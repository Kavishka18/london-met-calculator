import React, { useState, useEffect } from 'react';
import { Calculator, GraduationCap, TrendingUp, Award, BookOpen, Plus, Trash2, Info } from 'lucide-react';
import './App.css';

function App() {
  const [modules, setModules] = useState([
    { id: 1, name: 'Module 1', credits: 30, mark: 0, level: 5 }
  ]);
  const [moduleName, setModuleName] = useState('');
  const [moduleCredits, setModuleCredits] = useState(30);
  const [moduleMark, setModuleMark] = useState('');
  const [moduleLevel, setModuleLevel] = useState(5);
  const [overallGrade, setOverallGrade] = useState(null);
  const [classification, setClassification] = useState('');
  const [showGuidelines, setShowGuidelines] = useState(false);

  // London Met Grade Boundaries
  const gradeBoundaries = [
    { grade: 'First Class', min: 70, max: 100, color: '#10B981' },
    { grade: 'Upper Second', min: 60, max: 69, color: '#3B82F6' },
    { grade: 'Lower Second', min: 50, max: 59, color: '#8B5CF6' },
    { grade: 'Third Class', min: 40, max: 49, color: '#F59E0B' },
    { grade: 'Fail', min: 0, max: 39, color: '#EF4444' }
  ];

  const addModule = () => {
    if (!moduleName || moduleMark === '' || moduleMark < 0 || moduleMark > 100) {
      alert('Please enter valid module details');
      return;
    }

    const newModule = {
      id: modules.length + 1,
      name: moduleName,
      credits: parseInt(moduleCredits),
      mark: parseFloat(moduleMark),
      level: parseInt(moduleLevel)
    };

    setModules([...modules, newModule]);
    setModuleName('');
    setModuleMark('');
    setModuleCredits(30);
  };

  const removeModule = (id) => {
    setModules(modules.filter(module => module.id !== id));
  };

  const calculateGrade = () => {
    if (modules.length === 0) return;

    // Calculate weighted average based on credits
    let totalCredits = 0;
    let weightedSum = 0;

    modules.forEach(module => {
      totalCredits += module.credits;
      weightedSum += module.mark * module.credits;
    });

    const average = weightedSum / totalCredits;
    setOverallGrade(average.toFixed(2));

    // Determine classification
    let classificationText = '';
    if (average >= 70) classificationText = 'First Class Honours';
    else if (average >= 60) classificationText = 'Upper Second Class (2:1)';
    else if (average >= 50) classificationText = 'Lower Second Class (2:2)';
    else if (average >= 40) classificationText = 'Third Class Honours';
    else classificationText = 'Fail';

    setClassification(classificationText);
  };

  useEffect(() => {
    if (modules.length > 0 && modules.some(m => m.mark > 0)) {
      calculateGrade();
    }
  }, [modules]);

  const getGradeColor = (mark) => {
    if (mark >= 70) return '#10B981';
    if (mark >= 60) return '#3B82F6';
    if (mark >= 50) return '#8B5CF6';
    if (mark >= 40) return '#F59E0B';
    return '#EF4444';
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo-container">
          <GraduationCap className="logo-icon" />
          <div>
            <h1>London Metropolitan University</h1>
            <p className="subtitle">Grade Calculator & Classification Predictor</p>
          </div>
        </div>
        <Calculator className="header-calculator" />
      </header>

      <main className="main-content">
        <div className="grid-container">
          {/* Input Section */}
          <div className="input-section">
            <div className="section-header">
              <BookOpen className="section-icon" />
              <h2>Add Module</h2>
            </div>

            <div className="input-group">
              <label>Module Name</label>
              <input
                type="text"
                value={moduleName}
                onChange={(e) => setModuleName(e.target.value)}
                placeholder="e.g., Software Engineering"
                className="input-field"
              />
            </div>

            <div className="input-row">
              <div className="input-group">
                <label>Credits</label>
                <select
                  value={moduleCredits}
                  onChange={(e) => setModuleCredits(e.target.value)}
                  className="input-field"
                >
                  <option value="15">15 Credits</option>
                  <option value="30">30 Credits</option>
                  <option value="45">45 Credits</option>
                </select>
              </div>

              <div className="input-group">
                <label>Level</label>
                <select
                  value={moduleLevel}
                  onChange={(e) => setModuleLevel(e.target.value)}
                  className="input-field"
                >
                  <option value="4">Level 4</option>
                  <option value="5">Level 5</option>
                  <option value="6">Level 6</option>
                </select>
              </div>
            </div>

            <div className="input-group">
              <label>Mark (%)</label>
              <div className="mark-input-container">
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={moduleMark}
                  onChange={(e) => setModuleMark(e.target.value)}
                  placeholder="0-100"
                  className="input-field mark-input"
                />
                <span className="percentage-sign">%</span>
              </div>
            </div>

            <button onClick={addModule} className="add-button">
              <Plus size={20} />
              Add Module
            </button>

            <div className="guidelines-toggle">
              <button onClick={() => setShowGuidelines(!showGuidelines)} className="info-button">
                <Info size={18} />
                {showGuidelines ? 'Hide Guidelines' : 'Show Grading Guidelines'}
              </button>
            </div>

            {showGuidelines && (
              <div className="guidelines-panel">
                <h3>London Met Grading System</h3>
                <div className="grade-list">
                  {gradeBoundaries.map((grade, index) => (
                    <div key={index} className="grade-item">
                      <div className="grade-color" style={{ backgroundColor: grade.color }} />
                      <span className="grade-label">{grade.grade}:</span>
                      <span className="grade-range">{grade.min}% - {grade.max}%</span>
                    </div>
                  ))}
                </div>
                <p className="note">Note: Classification is based on weighted average of Level 5 and Level 6 modules.</p>
              </div>
            )}
          </div>

          {/* Results Section */}
          <div className="results-section">
            <div className="section-header">
              <TrendingUp className="section-icon" />
              <h2>Results</h2>
            </div>

            <div className="results-display">
              {overallGrade ? (
                <>
                  <div className="overall-grade">
                    <div className="grade-circle" style={{ borderColor: getGradeColor(overallGrade) }}>
                      <span className="grade-number">{overallGrade}%</span>
                    </div>
                    <div className="grade-details">
                      <h3 className="classification">{classification}</h3>
                      <p className="grade-description">
                        Weighted average based on {modules.length} module{modules.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>

                  <div className="progress-section">
                    <h4>Grade Distribution</h4>
                    <div className="progress-bars">
                      {gradeBoundaries.map((grade, index) => {
                        const isCurrent = overallGrade >= grade.min && overallGrade <= grade.max;
                        return (
                          <div key={index} className="progress-item">
                            <div className="progress-bar">
                              <div 
                                className="progress-fill" 
                                style={{ 
                                  width: isCurrent ? '100%' : '0%',
                                  backgroundColor: grade.color 
                                }}
                              />
                            </div>
                            <span className="progress-label" style={{ color: isCurrent ? grade.color : '#6B7280' }}>
                              {grade.grade}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              ) : (
                <div className="no-results">
                  <Award className="no-results-icon" />
                  <p>Add modules and marks to see your classification</p>
                </div>
              )}
            </div>
          </div>

          {/* Modules List */}
          <div className="modules-section">
            <div className="section-header">
              <BookOpen className="section-icon" />
              <h2>Your Modules</h2>
              <span className="module-count">{modules.length} module{modules.length !== 1 ? 's' : ''}</span>
            </div>

            <div className="modules-list">
              {modules.map((module) => (
                <div key={module.id} className="module-card">
                  <div className="module-header">
                    <h3>{module.name}</h3>
                    <button onClick={() => removeModule(module.id)} className="delete-button">
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <div className="module-details">
                    <div className="module-info">
                      <span className="info-tag">Level {module.level}</span>
                      <span className="info-tag">{module.credits} Credits</span>
                    </div>
                    <div className="module-mark" style={{ color: getGradeColor(module.mark) }}>
                      {module.mark}%
                    </div>
                  </div>
                  <div className="module-progress">
                    <div 
                      className="progress-track"
                      style={{ 
                        width: `${module.mark}%`,
                        backgroundColor: getGradeColor(module.mark)
                      }}
                    />
                  </div>
                </div>
              ))}

              {modules.length === 0 && (
                <div className="empty-modules">
                  <BookOpen className="empty-icon" />
                  <p>No modules added yet</p>
                  <p className="empty-hint">Add your first module using the form above</p>
                </div>
              )}
            </div>

            {modules.length > 0 && (
              <div className="modules-summary">
                <div className="summary-item">
                  <span>Total Credits:</span>
                  <span className="summary-value">
                    {modules.reduce((sum, module) => sum + module.credits, 0)}
                  </span>
                </div>
                <div className="summary-item">
                  <span>Average Mark:</span>
                  <span className="summary-value" style={{ color: getGradeColor(overallGrade || 0) }}>
                    {overallGrade ? `${overallGrade}%` : '0%'}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>London Metropolitan University Grade Calculator • For academic planning purposes only</p>
        <p className="footer-note">
          Always consult with your course leader for official grade calculations and classifications
        </p>
      </footer>
    </div>
  );
}

export default App;