import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { StudentDashboard } from './components/StudentDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { PracticeSession } from './components/PracticeSession';
import { BasicsPractice } from './components/BasicsPractice';
import { DSAPrep } from './components/DSAPrep';
import { ManualCompiler } from './components/ManualCompiler';
import { HomeSession } from './components/HomeSession';
import { LoginSession } from './components/LoginSession';
import { ProfileSession } from './components/ProfileSession';
import { type Language, type StudentProgress, mockStudents } from './data/languagesData';

const LOCAL_STORAGE_KEY = 'lingocode_students_data';

function App() {
  const [students, setStudents] = useState<StudentProgress[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentRole, setCurrentRole] = useState<'student' | 'admin'>('student');
  const [currentTab, setCurrentTab] = useState<'home' | 'courses' | 'basics' | 'dsa' | 'compiler' | 'profile'>('home');
  const [activeLanguage, setActiveLanguage] = useState<Language | null>(null);

  // Initialize data from localStorage or mock data
  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      try {
        setStudents(JSON.parse(stored));
      } catch (e) {
        setStudents(mockStudents);
      }
    } else {
      setStudents(mockStudents);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(mockStudents));
    }

    const auth = localStorage.getItem('lingocode_auth_session');
    if (auth) {
      try {
        const { role } = JSON.parse(auth);
        setIsAuthenticated(true);
        setCurrentRole(role);
      } catch (e) {
        // ignore
      }
    }
  }, []);

  const saveStudentsData = (updatedStudents: StudentProgress[]) => {
    setStudents(updatedStudents);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedStudents));
  };

  const handleResetData = () => {
    if (window.confirm('Are you sure you want to reset all progress data? This will restore mock defaults.')) {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      setStudents(mockStudents);
      setActiveLanguage(null);
      setCurrentTab('courses');
      setCurrentRole('student');
      alert('Data reset successfully!');
    }
  };

  const handleLogin = (email: string, role: 'student' | 'admin') => {
    setIsAuthenticated(true);
    setCurrentRole(role);
    localStorage.setItem('lingocode_auth_session', JSON.stringify({ email, role }));
    setCurrentTab(role === 'admin' ? 'courses' : 'home');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('lingocode_auth_session');
    setCurrentTab('home');
    setActiveLanguage(null);
  };

  const handleUpdateProfile = (newName: string, newAvatarUrl: string, newBio: string) => {
    const updated = students.map((s) => {
      if (s.userId === currentStudentId) {
        return {
          ...s,
          name: newName,
          avatar: newAvatarUrl,
          bio: newBio
        };
      }
      return s;
    });
    saveStudentsData(updated);
  };

  const currentStudentId = 'student-1'; // Mokshagna
  const currentStudent = students.find((s) => s.userId === currentStudentId) || mockStudents[0];

  const getTodayStr = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Helper to update student daily activity log and active streaks
  const updateDailyLogAndStreak = (
    student: StudentProgress,
    todayStr: string,
    timeSec: number,
    exercisesDelta: number,
    lessonsDelta: number
  ): StudentProgress => {
    // 1. Update daily log
    const dailyLog = { ...student.dailyLog };
    if (!dailyLog[todayStr]) {
      dailyLog[todayStr] = { activeTimeSec: 0, exercisesCompleted: 0, lessonsCompleted: 0 };
    }
    const todayLog = { ...dailyLog[todayStr] };
    todayLog.activeTimeSec += timeSec;
    todayLog.exercisesCompleted += exercisesDelta;
    todayLog.lessonsCompleted += lessonsDelta;
    dailyLog[todayStr] = todayLog;

    // 2. Update streak history
    let streakHistory = [...student.streakHistory];
    if (!streakHistory.includes(todayStr)) {
      streakHistory.push(todayStr);
    }
    const sortedDesc = Array.from(new Set(streakHistory)).sort(
      (a, b) => new Date(b).getTime() - new Date(a).getTime()
    );

    // Calculate consecutive days starting from today or yesterday
    let computedStreak = 0;
    const checkDate = new Date();
    checkDate.setHours(0, 0, 0, 0);
    const yesterday = new Date(checkDate);
    yesterday.setDate(checkDate.getDate() - 1);
    const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

    if (sortedDesc.includes(todayStr)) {
      computedStreak = 1;
      let runner = new Date(checkDate);
      while (true) {
        runner.setDate(runner.getDate() - 1);
        const runnerStr = `${runner.getFullYear()}-${String(runner.getMonth() + 1).padStart(2, '0')}-${String(runner.getDate()).padStart(2, '0')}`;
        if (sortedDesc.includes(runnerStr)) {
          computedStreak += 1;
        } else {
          break;
        }
      }
    } else if (sortedDesc.includes(yesterdayStr)) {
      computedStreak = 1;
      let runner = new Date(yesterday);
      while (true) {
        runner.setDate(runner.getDate() - 1);
        const runnerStr = `${runner.getFullYear()}-${String(runner.getMonth() + 1).padStart(2, '0')}-${String(runner.getDate()).padStart(2, '0')}`;
        if (sortedDesc.includes(runnerStr)) {
          computedStreak += 1;
        } else {
          break;
        }
      }
    }

    return {
      ...student,
      streakCount: computedStreak,
      streakHistory: sortedDesc.sort(),
      dailyLog
    };
  };

  const handleCompleteLesson = (lessonId: string) => {
    if (!activeLanguage) return;
    const todayStr = getTodayStr();

    const updated = students.map((s) => {
      if (s.userId === currentStudentId) {
        const courseProgress = { ...s.courseProgress };
        if (!courseProgress[activeLanguage.id]) {
          courseProgress[activeLanguage.id] = {
            completedLessons: [],
            completedExercises: [],
            activeTimeSec: 0,
            lastAccessed: new Date().toISOString()
          };
        }
        const prog = { ...courseProgress[activeLanguage.id] };
        prog.lastAccessed = new Date().toISOString();

        let isNew = false;
        if (!prog.completedLessons.includes(lessonId)) {
          prog.completedLessons = [...prog.completedLessons, lessonId];
          prog.activeTimeSec += 600;
          isNew = true;
        }
        courseProgress[activeLanguage.id] = prog;

        const updatedStudent = isNew 
          ? updateDailyLogAndStreak(s, todayStr, 600, 0, 1) 
          : s;

        return {
          ...updatedStudent,
          courseProgress
        };
      }
      return s;
    });
    saveStudentsData(updated);
  };

  const handleCompleteExercise = (exerciseId: string) => {
    if (!activeLanguage) return;
    const todayStr = getTodayStr();

    const updated = students.map((s) => {
      if (s.userId === currentStudentId) {
        const courseProgress = { ...s.courseProgress };
        if (!courseProgress[activeLanguage.id]) {
          courseProgress[activeLanguage.id] = {
            completedLessons: [],
            completedExercises: [],
            activeTimeSec: 0,
            lastAccessed: new Date().toISOString()
          };
        }
        const prog = { ...courseProgress[activeLanguage.id] };
        prog.lastAccessed = new Date().toISOString();

        let isNew = false;
        if (!prog.completedExercises.includes(exerciseId)) {
          prog.completedExercises = [...prog.completedExercises, exerciseId];
          prog.activeTimeSec += 300;
          isNew = true;
        }
        courseProgress[activeLanguage.id] = prog;

        const updatedStudent = isNew 
          ? updateDailyLogAndStreak(s, todayStr, 300, 1, 0) 
          : s;

        return {
          ...updatedStudent,
          courseProgress
        };
      }
      return s;
    });
    saveStudentsData(updated);
  };

  const handleCompleteBasicsQuestion = (questionId: string) => {
    const todayStr = getTodayStr();
    const updated = students.map((s) => {
      if (s.userId === currentStudentId) {
        const basicsCompleted = s.basicsCompleted || [];
        if (basicsCompleted.includes(questionId)) return s;

        const updatedStudent = updateDailyLogAndStreak(s, todayStr, 300, 1, 0);
        return {
          ...updatedStudent,
          basicsCompleted: [...basicsCompleted, questionId]
        };
      }
      return s;
    });
    saveStudentsData(updated);
  };

  const handleCompleteDSAProblem = (problemId: string) => {
    const todayStr = getTodayStr();
    const updated = students.map((s) => {
      if (s.userId === currentStudentId) {
        const dsaCompleted = s.dsaCompleted || [];
        if (dsaCompleted.includes(problemId)) return s;

        const updatedStudent = updateDailyLogAndStreak(s, todayStr, 600, 1, 0);
        return {
          ...updatedStudent,
          dsaCompleted: [...dsaCompleted, problemId]
        };
      }
      return s;
    });
    saveStudentsData(updated);
  };

  if (students.length === 0) {
    return (
      <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-primary)' }}>
        <div style={{ color: 'var(--text-muted)' }}>Loading LingoCode Platform...</div>
      </div>
    );
  }

  const currentCourseProgress = currentStudent.courseProgress[activeLanguage?.id || ''] || {
    completedLessons: [],
    completedExercises: []
  };

  if (!isAuthenticated) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', justifyContent: 'center', alignItems: 'center' }}>
        <LoginSession onLogin={handleLogin} />
        <footer style={{
          marginTop: 'auto',
          borderTop: '1px solid var(--border-glass)',
          padding: '24px',
          width: '100%',
          textAlign: 'center',
          fontSize: '13px',
          color: 'var(--text-dim)'
        }}>
          <div>LingoCode Sandbox Compiler Platform • Day Streaks Powered by 🔥</div>
        </footer>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header 
        currentTab={currentTab}
        onChangeTab={(tab) => {
          setCurrentTab(tab);
          setActiveLanguage(null);
        }}
        currentRole={currentRole} 
        onChangeRole={(role) => {
          setCurrentRole(role);
          setActiveLanguage(null);
        }} 
        student={currentStudent}
        onResetData={handleResetData}
      />

      <main className="app-container">
        {activeLanguage ? (
          <PracticeSession 
            language={activeLanguage}
            completedLessons={currentCourseProgress.completedLessons}
            completedExercises={currentCourseProgress.completedExercises}
            onCompleteLesson={handleCompleteLesson}
            onCompleteExercise={handleCompleteExercise}
            onBackToDashboard={() => setActiveLanguage(null)}
          />
        ) : currentRole === 'student' ? (
          <>
            {currentTab === 'home' && (
              <HomeSession onChangeTab={setCurrentTab} />
            )}
            {currentTab === 'courses' && (
              <StudentDashboard 
                progress={currentStudent} 
                onSelectLanguage={(lang) => setActiveLanguage(lang)}
                onChangeTab={setCurrentTab}
              />
            )}
            {currentTab === 'basics' && (
              <BasicsPractice 
                completedQuestions={currentStudent.basicsCompleted || []}
                onCompleteQuestion={handleCompleteBasicsQuestion}
                streakCount={currentStudent.streakCount}
              />
            )}
            {currentTab === 'dsa' && (
              <DSAPrep 
                completedProblems={currentStudent.dsaCompleted || []}
                onCompleteProblem={handleCompleteDSAProblem}
              />
            )}
            {currentTab === 'compiler' && (
              <ManualCompiler />
            )}
            {currentTab === 'profile' && (
              <ProfileSession 
                student={currentStudent} 
                onUpdateProfile={handleUpdateProfile} 
                onLogout={handleLogout} 
              />
            )}
          </>
        ) : (
          <AdminDashboard 
            students={students} 
            currentStudentId={currentStudentId}
          />
        )}
      </main>

      <footer style={{
        marginTop: 'auto',
        borderTop: '1px solid var(--border-glass)',
        padding: '24px',
        textAlign: 'center',
        fontSize: '13px',
        color: 'var(--text-dim)'
      }}>
        <div>LingoCode Sandbox Compiler Platform • Day Streaks Powered by 🔥</div>
        <div style={{ marginTop: '4px' }}>Developed for Custom Code Executions & Learning Paths</div>
      </footer>
    </div>
  );
}

export default App;
