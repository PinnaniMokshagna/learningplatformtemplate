import React, { useState } from 'react';
import { basicsPracticeData, type BasicQuestion } from '../data/basicsPracticeData';
import { HelpCircle, CheckCircle, Flame, ChevronDown, ChevronRight, Check } from 'lucide-react';

interface BasicsPracticeProps {
  completedQuestions: string[];
  onCompleteQuestion: (questionId: string) => void;
  streakCount: number;
}

type ProgrammingLang = 'python' | 'java' | 'c' | 'cpp' | 'javascript';

export const BasicsPractice: React.FC<BasicsPracticeProps> = ({
  completedQuestions,
  onCompleteQuestion,
  streakCount
}) => {
  const [selectedLang, setSelectedLang] = useState<ProgrammingLang>('python');
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>('basics-q1');
  const [expandedCategories, setExpandedCategories] = useState<{ [cat: string]: boolean }>({
    'Variables': true,
    'Operators': false,
    'Branching': false,
    'Loops': false,
    'Arrays': false,
    'Functions': false
  });
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);

  // Group questions by category
  const categories: BasicQuestion['category'][] = ['Variables', 'Operators', 'Branching', 'Loops', 'Arrays', 'Functions'];
  
  const activeQuestion = basicsPracticeData.find(q => q.id === selectedQuestionId) || basicsPracticeData[0];
  const activeTranslation = activeQuestion.translations[selectedLang] || activeQuestion.translations['python'];

  const toggleCategory = (cat: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [cat]: !prev[cat]
    }));
  };

  const handleSelectQuestion = (qId: string) => {
    setSelectedQuestionId(qId);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setShowHint(false);
  };

  const handleSelectOption = (opt: string) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(opt);
  };

  const handleVerify = () => {
    if (!selectedOption) return;
    setIsAnswerSubmitted(true);
    if (selectedOption === activeTranslation.correctAnswer) {
      onCompleteQuestion(activeQuestion.id);
    }
  };

  const handleLanguageChange = (lang: ProgrammingLang) => {
    setSelectedLang(lang);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setShowHint(false);
  };

  const getCompletedCountInCategory = (cat: string) => {
    return basicsPracticeData
      .filter(q => q.category === cat && completedQuestions.includes(q.id))
      .length;
  };

  const totalCompleted = completedQuestions.length;
  const totalQuestionsCount = basicsPracticeData.length;

  return (
    <div className="practice-container" style={{ '--lang-color': 'var(--clr-primary)' } as React.CSSProperties}>
      
      {/* Sidebar: 60 Questions Index */}
      <div className="glass-panel practice-sidebar" style={{ maxHeight: '78vh', overflowY: 'auto', padding: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: '700' }}>Basics Practice</h4>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>60 Beginner Challenges</span>
          </div>
          <div className="streak-counter" style={{ padding: '4px 10px', fontSize: '13px' }}>
            <Flame size={14} fill="currentColor" className="streak-icon" />
            <span>{streakCount}</span>
          </div>
        </div>

        {/* Aggregate Progress Dial */}
        <div style={{ padding: '12px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '8px', border: '1px solid var(--border-glass)', marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-muted)' }}>
            <span>Total Completed</span>
            <span>{totalCompleted} / {totalQuestionsCount}</span>
          </div>
          <div className="lang-progress-bar-bg" style={{ height: '6px', marginTop: '6px' }}>
            <div className="lang-progress-bar-fill" style={{ width: `${(totalCompleted / totalQuestionsCount) * 100}%` }} />
          </div>
        </div>

        {/* Categories List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {categories.map((cat) => {
            const isExpanded = expandedCategories[cat];
            const catQuestions = basicsPracticeData.filter(q => q.category === cat);
            const doneInCat = getCompletedCountInCategory(cat);

            return (
              <div key={cat} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {/* Category Header */}
                <button
                  onClick={() => toggleCategory(cat)}
                  style={{
                    width: '100%',
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid var(--border-glass)',
                    borderRadius: '8px',
                    padding: '10px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    color: 'var(--text-main)',
                    fontWeight: 600,
                    fontSize: '13px',
                    textAlign: 'left'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    <span>{cat}</span>
                  </div>
                  <span style={{ fontSize: '11px', background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '10px', color: 'var(--text-muted)' }}>
                    {doneInCat} / {catQuestions.length}
                  </span>
                </button>

                {/* Category Questions (collapsible) */}
                {isExpanded && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', paddingLeft: '14px', marginTop: '4px' }}>
                    {catQuestions.map((q, idx) => {
                      const isCompleted = completedQuestions.includes(q.id);
                      const isActive = q.id === selectedQuestionId;

                      return (
                        <button
                          key={q.id}
                          onClick={() => handleSelectQuestion(q.id)}
                          style={{
                            width: '100%',
                            background: isActive 
                              ? 'var(--clr-primary-glow)' 
                              : (isCompleted ? 'rgba(16, 185, 129, 0.03)' : 'transparent'),
                            border: '1px solid',
                            borderColor: isActive 
                              ? 'var(--clr-primary)' 
                              : (isCompleted ? 'rgba(16, 185, 129, 0.15)' : 'transparent'),
                            borderRadius: '6px',
                            padding: '8px 10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            cursor: 'pointer',
                            color: isActive ? 'var(--text-main)' : 'var(--text-muted)',
                            fontSize: '12px',
                            textAlign: 'left',
                            transition: 'all 0.15s ease'
                          }}
                        >
                          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {idx + 1}. {q.title}
                          </span>
                          {isCompleted && (
                            <Check size={12} style={{ color: 'var(--clr-success)', flexShrink: 0 }} />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Panel: Interactive Question Console */}
      <div className="glass-panel practice-main-panel">
        
        {/* Language Switcher Bar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
          <div>
            <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>Active Language</span>
            <div style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
              {(['python', 'java', 'c', 'cpp', 'javascript'] as ProgrammingLang[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => handleLanguageChange(lang)}
                  style={{
                    background: selectedLang === lang ? 'var(--clr-primary)' : 'rgba(255,255,255,0.03)',
                    border: '1px solid',
                    borderColor: selectedLang === lang ? 'transparent' : 'var(--border-glass)',
                    color: selectedLang === lang ? '#000' : 'var(--text-muted)',
                    padding: '4px 10px',
                    borderRadius: '16px',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    textTransform: 'uppercase',
                    transition: 'all 0.15s'
                  }}
                >
                  {lang === 'cpp' ? 'C++' : lang}
                </button>
              ))}
            </div>
          </div>
          
          <span style={{ fontSize: '12px', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-glass)', padding: '6px 12px', borderRadius: '12px', color: 'var(--text-muted)' }}>
            Category: <strong>{activeQuestion.category}</strong>
          </span>
        </div>

        {/* Practice Question block */}
        <div className="practice-exercise-block">
          <div className="exercise-question-box">
            <h3 className="exercise-question-title" style={{ fontSize: '20px', lineHeight: '1.4' }}>
              {activeTranslation.prompt}
            </h3>

            {activeTranslation.codeBlock && (
              <pre className="code-editor-sim" style={{ marginTop: '16px' }}>
                <code>{activeTranslation.codeBlock}</code>
              </pre>
            )}

            {/* Answer Selector Grid */}
            <div className="options-list" style={{ marginTop: '20px' }}>
              {activeTranslation.options.map((option, idx) => {
                const letter = String.fromCharCode(65 + idx);
                const isSelected = selectedOption === option;
                
                let optionClass = '';
                if (isAnswerSubmitted) {
                  if (option === activeTranslation.correctAnswer) {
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
          </div>

          {/* Hint disclosure */}
          {showHint && (
            <div className="hint-box">
              <strong>Hint:</strong> {activeTranslation.hint}
            </div>
          )}

          {/* Submit/Feedback Row */}
          {isAnswerSubmitted && (
            <div className={`feedback-banner ${selectedOption === activeTranslation.correctAnswer ? 'success' : 'error'}`}>
              {selectedOption === activeTranslation.correctAnswer ? (
                <>
                  <CheckCircle size={20} />
                  <div>
                    <strong>Correct!</strong> Great work! That is the correct syntax for {selectedLang === 'cpp' ? 'C++' : selectedLang}.
                  </div>
                </>
              ) : (
                <>
                  <HelpCircle size={20} />
                  <div>
                    <strong>Incorrect.</strong> The correct answer was: <code>{activeTranslation.correctAnswer}</code>.
                  </div>
                </>
              )}
            </div>
          )}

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
                onClick={handleVerify}
                disabled={!selectedOption}
              >
                Verify Answer
              </button>
            ) : (
              <button 
                className="btn" 
                onClick={() => {
                  // Automatically select next question if possible
                  const currentIdx = basicsPracticeData.findIndex(q => q.id === selectedQuestionId);
                  if (currentIdx + 1 < basicsPracticeData.length) {
                    handleSelectQuestion(basicsPracticeData[currentIdx + 1].id);
                  }
                }}
              >
                Next Question
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
