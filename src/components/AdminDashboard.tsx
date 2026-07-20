import React, { useState } from 'react';
import { type StudentProgress, languagesData } from '../data/languagesData';
import { Search, Flame, Clock, BarChart2, BookOpen, Filter, ClipboardCheck, Brain } from 'lucide-react';

interface AdminDashboardProps {
  students: StudentProgress[];
  currentStudentId: string;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ students, currentStudentId }) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedLanguageFilter, setSelectedLanguageFilter] = useState<string>('all');
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);

  // Find the selected student profile
  const activeStudentId = selectedStudentId || currentStudentId;
  const selectedStudent = students.find((s) => s.userId === activeStudentId) || students[0];

  // Aggregated System Stats
  const totalStudents = students.length;
  
  const avgStreak = Math.round(
    students.reduce((acc, student) => acc + student.streakCount, 0) / totalStudents
  );

  // Calculate system-wide completion rate
  const totalCourseLessonsCount = languagesData.reduce((acc, lang) => acc + lang.lessons.length, 0);
  
  const systemCompletionRate = Math.round(
    (students.reduce((acc, student) => {
      let completed = 0;
      Object.keys(student.courseProgress).forEach((cId) => {
        completed += student.courseProgress[cId].completedLessons.length;
      });
      return acc + (completed / totalCourseLessonsCount);
    }, 0) / totalStudents) * 100
  );

  // Filter students based on search and selected course
  const filteredStudents = students.filter((student) => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedLanguageFilter === 'all') {
      return matchesSearch;
    } else {
      return matchesSearch && student.courseProgress[selectedLanguageFilter] !== undefined;
    }
  });

  // Calculate detailed stats for selected student
  const getStudentStats = (student: StudentProgress) => {
    let completedCount = 0;
    let totalTimeSec = 0;
    
    Object.keys(student.courseProgress).forEach((cId) => {
      completedCount += student.courseProgress[cId].completedLessons.length;
      totalTimeSec += student.courseProgress[cId].activeTimeSec;
    });

    const remainingCount = totalCourseLessonsCount - completedCount;
    return {
      completedCount,
      remainingCount,
      activeMins: Math.round(totalTimeSec / 60)
    };
  };

  // Setup data for selected student's daily log bar chart
  const getDailyLogData = (student: StudentProgress) => {
    const dailyLog = student.dailyLog;
    const dates = Object.keys(dailyLog).sort();
    
    // Fallback if logs are empty
    if (dates.length === 0) {
      return [
        { date: 'Mon', fullDate: 'Mon', mins: 0, exercises: 0, lessons: 0 },
        { date: 'Tue', fullDate: 'Tue', mins: 0, exercises: 0, lessons: 0 },
        { date: 'Wed', fullDate: 'Wed', mins: 0, exercises: 0, lessons: 0 }
      ];
    }

    return dates.map((dateStr) => {
      const log = dailyLog[dateStr];
      const label = dateStr.substring(5);
      return {
        date: label,
        fullDate: dateStr,
        mins: Math.round(log.activeTimeSec / 60),
        exercises: log.exercisesCompleted,
        lessons: log.lessonsCompleted
      };
    });
  };

  const chartData = getDailyLogData(selectedStudent);
  const maxMins = Math.max(...chartData.map((d) => d.mins), 10); // avoid division by 0

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Title block */}
      <div>
        <h2 style={{ fontSize: '28px', fontWeight: '800' }}>
          Admin <span className="text-gradient">Performance Monitor</span> 📊
        </h2>
        <p style={{ marginTop: '4px' }}>
          Track daily student progress, streaks, basics questions, and DSA metrics system-wide.
        </p>
      </div>

      {/* Admin stats widgets */}
      <div className="admin-summary-grid">
        <div className="admin-summary-card">
          <div style={{ fontSize: '13px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
            Total Students
          </div>
          <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--clr-primary)' }}>{totalStudents}</div>
          <div style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Registered learners</div>
        </div>

        <div className="admin-summary-card">
          <div style={{ fontSize: '13px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
            Average Streak
          </div>
          <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--clr-streak)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            {avgStreak} <Flame size={20} fill="currentColor" />
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Active daily retention</div>
        </div>

        <div className="admin-summary-card">
          <div style={{ fontSize: '13px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
            Avg Completion
          </div>
          <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--clr-success)' }}>{systemCompletionRate}%</div>
          <div style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Curriculum coverage</div>
        </div>

        <div className="admin-summary-card">
          <div style={{ fontSize: '13px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
            Active Courses
          </div>
          <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--clr-warning)' }}>{languagesData.length}</div>
          <div style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Spoken & programming languages</div>
        </div>
      </div>

      {/* Main Admin Section: Directory & Detailed Progress */}
      <div className="dashboard-grid">
        
        {/* Left: Student Table and Filters */}
        <div className="glass-panel student-table-panel">
          <div className="search-filter-row">
            <h3 style={{ fontSize: '18px', fontWeight: '700' }}>Student Directory</h3>
            
            <div className="search-input-wrapper">
              <Search className="search-input-icon" size={16} />
              <input 
                type="text" 
                placeholder="Search students..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Filter Chips for Languages */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflowX: 'auto', paddingBottom: '6px' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Filter size={12} /> Filter:
            </span>
            <button 
              className={`filter-chip ${selectedLanguageFilter === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedLanguageFilter('all')}
            >
              All
            </button>
            {languagesData.map((lang) => (
              <button
                key={lang.id}
                className={`filter-chip ${selectedLanguageFilter === lang.id ? 'active' : ''}`}
                onClick={() => setSelectedLanguageFilter(lang.id)}
              >
                {lang.name}
              </button>
            ))}
          </div>

          {/* Students list table */}
          <div className="table-container">
            <table className="student-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Streak</th>
                  <th>Basics Done</th>
                  <th>DSA Solved</th>
                  <th>Active Time</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student) => {
                    const stats = getStudentStats(student);
                    const isSelected = selectedStudent.userId === student.userId;
                    const isMe = student.userId === currentStudentId;
                    const basicsDone = student.basicsCompleted?.length || 0;
                    const dsaSolved = student.dsaCompleted?.length || 0;

                    return (
                      <tr 
                        key={student.userId} 
                        className={isSelected ? 'selected' : ''}
                        onClick={() => setSelectedStudentId(student.userId)}
                      >
                        <td>
                          <div className="student-profile-td">
                            <img className="student-avatar-img" src={student.avatar} alt={student.name} />
                            <div>
                              <span className="student-name">
                                {student.name}
                              </span>
                              {isMe && (
                                <span style={{ fontSize: '10px', background: 'var(--clr-primary-glow)', color: 'var(--clr-primary)', padding: '2px 6px', borderRadius: '8px', marginLeft: '6px', fontWeight: 'bold' }}>
                                  YOU
                                </span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="admin-streak-badge">
                            {student.streakCount} <Flame size={14} fill="currentColor" />
                          </span>
                        </td>
                        <td>
                          <span style={{ color: 'var(--clr-primary)', fontWeight: 600 }}>{basicsDone} / 60</span>
                        </td>
                        <td>
                          <span style={{ color: 'var(--clr-success)', fontWeight: 600 }}>{dsaSolved} / 5</span>
                        </td>
                        <td>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                            <Clock size={12} style={{ color: 'var(--text-dim)' }} />
                            {stats.activeMins} min
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={5} style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
                      No students found matching your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Detailed Performance Tracker (Drill down) */}
        <div className="glass-panel student-drilldown-panel">
          <div className="drilldown-header">
            <img className="drilldown-avatar" src={selectedStudent.avatar} alt={selectedStudent.name} />
            <div className="drilldown-meta">
              <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-dim)', fontWeight: 600 }}>
                Student Performance
              </span>
              <h3>{selectedStudent.name}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px', fontSize: '13px' }}>
                <span style={{ color: 'var(--clr-streak)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '3px' }}>
                  <Flame size={14} fill="currentColor" /> {selectedStudent.streakCount} Day Streak
                </span>
                <span style={{ color: 'var(--text-muted)' }}>•</span>
                <span style={{ color: 'var(--text-muted)' }}>
                  Active learning: {getStudentStats(selectedStudent).activeMins} min
                </span>
              </div>
            </div>
          </div>

          {/* Daily study timeline bar chart */}
          <div className="drilldown-daily-stats">
            <h4 style={{ fontSize: '15px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <BarChart2 size={16} className="text-gradient" />
              <span>Daily Study Time (mins)</span>
            </h4>
            
            <div className="daily-log-bar-chart">
              {chartData.map((data, index) => {
                const barHeightPercent = Math.min((data.mins / maxMins) * 100, 100);

                return (
                  <div key={index} className="chart-bar-wrapper">
                    <div 
                      className="chart-bar" 
                      style={{ 
                        height: `${barHeightPercent}%`,
                        background: selectedStudent.userId === currentStudentId ? 'var(--clr-primary)' : 'var(--text-muted)'
                      }} 
                    />
                    <div className="chart-tooltip">
                      <strong>{data.fullDate}</strong>
                      <div style={{ marginTop: '2px' }}>⏱ {data.mins} mins study</div>
                      <div>🔥 {data.exercises} exercises done</div>
                      <div>📚 {data.lessons} lessons completed</div>
                    </div>
                    <span className="chart-bar-label">{data.date}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Core Modules Breakdown */}
          <div>
            <h4 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ClipboardCheck size={16} className="text-gradient" />
              <span>Syllabus Modules Progress</span>
            </h4>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {/* Basics Card */}
              <div style={{ background: 'rgba(30,41,59,0.25)', border: '1px solid var(--border-glass)', padding: '16px', borderRadius: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 600 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><ClipboardCheck size={14} style={{ color: 'var(--clr-primary)' }} /> Basics Practice</span>
                  <span style={{ color: 'var(--clr-primary)' }}>{Math.round(((selectedStudent.basicsCompleted?.length || 0) / 60) * 100)}%</span>
                </div>
                <div className="lang-progress-bar-bg" style={{ height: '5px', marginTop: '8px', overflow: 'hidden' }}>
                  <div className="lang-progress-bar-fill" style={{ width: `${((selectedStudent.basicsCompleted?.length || 0) / 60) * 100}%`, background: 'var(--clr-primary)' }} />
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-dim)', marginTop: '6px', textAlign: 'right' }}>
                  {selectedStudent.basicsCompleted?.length || 0} of 60 questions completed
                </div>
              </div>

              {/* DSA Card */}
              <div style={{ background: 'rgba(30,41,59,0.25)', border: '1px solid var(--border-glass)', padding: '16px', borderRadius: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 600 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Brain size={14} style={{ color: 'var(--clr-success)' }} /> DSA Prep</span>
                  <span style={{ color: 'var(--clr-success)' }}>{Math.round(((selectedStudent.dsaCompleted?.length || 0) / 5) * 100)}%</span>
                </div>
                <div className="lang-progress-bar-bg" style={{ height: '5px', marginTop: '8px', overflow: 'hidden' }}>
                  <div className="lang-progress-bar-fill" style={{ width: `${((selectedStudent.dsaCompleted?.length || 0) / 5) * 100}%`, background: 'var(--clr-success)' }} />
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-dim)', marginTop: '6px', textAlign: 'right' }}>
                  {selectedStudent.dsaCompleted?.length || 0} of 5 challenges solved
                </div>
              </div>
            </div>
          </div>

          {/* Course-by-course progress details */}
          <div style={{ marginTop: '8px' }}>
            <h4 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <BookOpen size={16} className="text-gradient" />
              <span>Progress by Course</span>
            </h4>

            <div className="drilldown-course-progress-row">
              {languagesData.map((lang) => {
                const prog = selectedStudent.courseProgress[lang.id] || {
                  completedLessons: [],
                  completedExercises: [],
                  activeTimeSec: 0,
                  lastAccessed: ''
                };
                const completedCount = prog.completedLessons.length;
                const totalCount = lang.lessons.length;
                const percent = Math.round((completedCount / totalCount) * 100);

                return (
                  <div key={lang.id} className="drilldown-course-progress-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 600, fontSize: '13px' }}>{lang.name}</span>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{percent}%</span>
                    </div>
                    <div className="lang-progress-bar-bg" style={{ height: '4px' }}>
                      <div 
                        className="lang-progress-bar-fill" 
                        style={{ 
                          width: `${percent}%`,
                          background: `var(${lang.themeColor})` 
                        }} 
                      />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-dim)' }}>
                      <span>{completedCount} of {totalCount} lessons</span>
                      <span>{Math.round(prog.activeTimeSec / 60)}m</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
