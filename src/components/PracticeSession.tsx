import React, { useState } from 'react';
import { type Language, type Question } from '../data/languagesData';
import { ArrowLeft, BookOpen, CheckCircle, HelpCircle, ChevronRight, Award, Compass } from 'lucide-react';

interface PracticeSessionProps {
  language: Language;
  completedLessons: string[];
  completedExercises: string[];
  onCompleteLesson: (lessonId: string) => void;
  onCompleteExercise: (exerciseId: string) => void;
  onBackToDashboard: () => void;
}

export const PracticeSession: React.FC<PracticeSessionProps> = ({
  language,
  completedLessons,
  completedExercises,
  onCompleteLesson,
  onCompleteExercise,
  onBackToDashboard,
}) => {
  const [selectedLessonId, setSelectedLessonId] = useState<string>(language.lessons[0]?.id || '');
  const [currentExerciseIdx, setCurrentExerciseIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [userScore, setUserScore] = useState<number>(0);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);

  const activeLesson = language.lessons.find(l => l.id === selectedLessonId);
  const exercises = language.exercises;
  const currentQuestion: Question | undefined = exercises[currentExerciseIdx];

  const handleSelectOption = (option: string) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(option);
  };

  const handleVerifyAnswer = () => {
    if (!selectedOption || !currentQuestion) return;
    setIsAnswerSubmitted(true);
    
    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    if (isCorrect) {
      setUserScore(prev => prev + 1);
      onCompleteExercise(currentQuestion.id);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setShowHint(false);
    
    if (currentExerciseIdx + 1 < exercises.length) {
      setCurrentExerciseIdx(prev => prev + 1);
    } else {
      // Completed all questions in the practice session
      setShowSuccessModal(true);
      
      // Also automatically mark the current lesson as completed!
      if (selectedLessonId) {
        onCompleteLesson(selectedLessonId);
      }
    }
  };

  const handleSelectLesson = (lessonId: string) => {
    setSelectedLessonId(lessonId);
    // Reset exercise progress when changing lessons
    setCurrentExerciseIdx(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setShowHint(false);
    setShowSuccessModal(false);
    setUserScore(0);
  };

  const handleCompletePracticeSession = () => {
    setShowSuccessModal(false);
    onBackToDashboard();
  };

  return (
    <div className="practice-container">
      {/* Sidebar: Curriculum */}
      <div className="glass-panel practice-sidebar">
        <button className="btn" onClick={onBackToDashboard} style={{ width: '100%', gap: '8px', justifyContent: 'flex-start' }}>
          <ArrowLeft size={16} />
          <span>Back to Dashboard</span>
        </button>

        <div style={{ marginTop: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
            <BookOpen size={16} />
            <span style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Curriculum</span>
          </div>
          
          <div className="lesson-list">
            {language.lessons.map((lesson) => {
              const isCompleted = completedLessons.includes(lesson.id);
              const isActive = lesson.id === selectedLessonId;
              
              return (
                <button
                  key={lesson.id}
                  className={`lesson-item-btn ${isActive ? 'active' : ''}`}
                  onClick={() => handleSelectLesson(lesson.id)}
                >
                  {isCompleted ? (
                    <CheckCircle size={16} className="lesson-check-icon" fill="currentColor" style={{ color: '#fff', fill: 'var(--clr-success)' }} />
                  ) : (
                    <div className="lesson-bullet" />
                  )}
                  <div className="lesson-info">
                    <span className="lesson-info-title">{lesson.title}</span>
                    <span className="lesson-info-meta">{lesson.durationMin} mins</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ marginTop: 'auto', padding: '16px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-glass)' }}>
          <h5 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>Course Progress</h5>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginTop: '8px' }}>
            <span>Lessons Done:</span>
            <span style={{ fontWeight: 600 }}>
              {language.lessons.filter(l => completedLessons.includes(l.id)).length} / {language.lessons.length}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginTop: '4px' }}>
            <span>Exercises:</span>
            <span style={{ fontWeight: 600 }}>
              {language.exercises.filter(q => completedExercises.includes(q.id)).length} / {language.exercises.length}
            </span>
          </div>
        </div>
      </div>

      {/* Main Console */}
      <div className="glass-panel practice-main-panel" style={{ '--lang-color': `var(${language.themeColor})` } as React.CSSProperties}>
        {showSuccessModal ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', border: '2px solid var(--clr-success)' }}>
              <Award size={40} style={{ color: 'var(--clr-success)' }} />
            </div>
            <div>
              <h2 style={{ fontSize: '28px', fontWeight: '800' }}>Practice Complete!</h2>
              <p style={{ marginTop: '8px', fontSize: '16px' }}>
                You scored <strong style={{ color: 'var(--clr-success)' }}>{userScore} / {exercises.length}</strong> in the {language.name} practice session.
              </p>
              <p style={{ fontSize: '14px', marginTop: '4px' }}>
                Your performance stats and daily streak (🔥) have been updated!
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
              <button className="btn btn-primary" onClick={handleCompletePracticeSession}>
                Finish & Go to Dashboard
              </button>
              {language.lessons.some(l => !completedLessons.includes(l.id)) && (
                <button 
                  className="btn" 
                  onClick={() => {
                    const nextUncompleted = language.lessons.find(l => !completedLessons.includes(l.id));
                    if (nextUncompleted) handleSelectLesson(nextUncompleted.id);
                  }}
                >
                  Next Lesson <ChevronRight size={16} />
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="lesson-detail-hero">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  padding: '3px 8px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-glass)',
                  borderRadius: '12px'
                }}>
                  {language.difficulty}
                </span>
                <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>• {language.name} Study</span>
              </div>
              <h2 style={{ fontSize: '26px', marginTop: '10px', color: 'var(--text-main)' }}>
                {activeLesson?.title || 'Practice Session'}
              </h2>
              <p className="lesson-detail-desc">{activeLesson?.description}</p>
            </div>

            {currentQuestion ? (
              <div className="practice-exercise-block">
                {/* Progress bar */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    <span>Practice Exercise ({currentExerciseIdx + 1} of {exercises.length})</span>
                    <span>{Math.round(((currentExerciseIdx) / exercises.length) * 100)}% Complete</span>
                  </div>
                  <div className="lang-progress-bar-bg" style={{ height: '8px' }}>
                    <div 
                      className="lang-progress-bar-fill" 
                      style={{ 
                        width: `${((currentExerciseIdx) / exercises.length) * 100}%`,
                        background: 'var(--lang-color, var(--clr-primary))' 
                      }} 
                    />
                  </div>
                </div>

                {/* Question Details */}
                <div className="exercise-question-box">
                  <h3 className="exercise-question-title">{currentQuestion.prompt}</h3>
                  
                  {currentQuestion.codeBlock && (
                    <pre className="code-editor-sim">
                      <code>{currentQuestion.codeBlock}</code>
                    </pre>
                  )}

                  {/* Multiple Choice Options */}
                  {currentQuestion.options && (
                    <div className="options-list">
                      {currentQuestion.options.map((option, idx) => {
                        const letter = String.fromCharCode(65 + idx); // A, B, C, D
                        const isSelected = selectedOption === option;
                        
                        let optionClass = '';
                        if (isAnswerSubmitted) {
                          if (option === currentQuestion.correctAnswer) {
                            optionClass = 'correct';
                          } else if (isSelected) {
                            optionClass = 'incorrect';
                          }
                        } else if (isSelected) {
                          optionClass = 'selected';
                        }

                        return (
                          <button
                            key={idx}
                            className={`option-btn ${optionClass}`}
                            onClick={() => handleSelectOption(option)}
                            disabled={isAnswerSubmitted}
                          >
                            <span className="option-letter">{letter}</span>
                            <span>{option}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Hint panel */}
                {showHint && (
                  <div className="hint-box">
                    <strong>Hint:</strong> {currentQuestion.hint}
                  </div>
                )}

                {/* Feedbacks banner */}
                {isAnswerSubmitted && (
                  <div className={`feedback-banner ${selectedOption === currentQuestion.correctAnswer ? 'success' : 'error'}`}>
                    {selectedOption === currentQuestion.correctAnswer ? (
                      <>
                        <CheckCircle size={20} />
                        <div>
                          <strong>Correct!</strong> Stellar job! You have earned points for this course.
                        </div>
                      </>
                    ) : (
                      <>
                        <HelpCircle size={20} />
                        <div>
                          <strong>Incorrect.</strong> The correct answer was: <code>{currentQuestion.correctAnswer}</code>.
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* Actions row */}
                <div className="practice-actions-row">
                  <span 
                    className="hint-trigger" 
                    onClick={() => setShowHint(!showHint)}
                    style={{ visibility: isAnswerSubmitted ? 'hidden' : 'visible' }}
                  >
                    <HelpCircle size={16} />
                    <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                  </span>

                  {!isAnswerSubmitted ? (
                    <button 
                      className="btn btn-primary" 
                      onClick={handleVerifyAnswer}
                      disabled={!selectedOption}
                      style={{ background: 'var(--lang-color, var(--clr-primary))' }}
                    >
                      Verify Answer
                    </button>
                  ) : (
                    <button className="btn btn-primary" onClick={handleNextQuestion}>
                      {currentExerciseIdx + 1 < exercises.length ? 'Next Question' : 'Complete Practice'}
                      <ChevronRight size={16} />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="empty-state">
                <Compass size={40} style={{ color: 'var(--text-dim)', marginBottom: '12px' }} />
                <h3>No practice items available for this course.</h3>
                <p style={{ marginTop: '8px' }}>Please select another lesson or try again later.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
