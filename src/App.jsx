import React, { useState } from 'react';
import './App.css';

const questionsData = [
  {
    questionText: 'What is the capital of France?',
    options: ['Berlin', 'Madrid', 'Paris'],
    correctAnswer: 'Paris',
  },
  {
    questionText: 'Which language is mostly used to write React apps?',
    options: ['Java', 'JavaScript', 'Python'],
    correctAnswer: 'JavaScript',
  },
  {
    questionText: 'What does CSS stand for?',
    options: ['Cascading Style Sheets', 'Colorful Style Sheets', 'Computer Style Sheets'],
    correctAnswer: 'Cascading Style Sheets',
  },
  {
    questionText: 'Who is the original creator of git and Linux?',
    options: ['Bill Gates', 'Linus Torvalds', 'Steve Jobs'],
    correctAnswer: 'Linus Torvalds',
  }
];

// QuestionCard Component
function QuestionCard({ questionText, options, onAnswer }) {
  return (
    <div className="question-card">
      <h2 className="question-text">{questionText}</h2>
      <div className="options-container">
        {options.map((option, index) => (
          <button
            key={index}
            className="option-button"
            onClick={() => onAnswer(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

// Quiz Component
function Quiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userScore, setUserScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (selectedOption) => {
    // Check if the answer is correct
    const isCorrect = selectedOption === questionsData[currentIndex].correctAnswer;

    if (isCorrect) {
      setUserScore(userScore + 1);
    }

    // Move to next question or show results
    const nextIndex = currentIndex + 1;
    if (nextIndex < questionsData.length) {
      setCurrentIndex(nextIndex);
    } else {
      setShowResults(true);
    }
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setUserScore(0);
    setShowResults(false);
  };

  return (
    <div className="quiz-container">
      {showResults ? (
        <div className="results-card">
          <h2 className="results-title">Quiz Completed!</h2>
          <p className="score-text">You scored {userScore} out of {questionsData.length}</p>
          {userScore === questionsData.length ? (
            <p className="feedback excellent">Excellent!</p>
          ) : (
            <p className="feedback practice">Keep Practicing!</p>
          )}
          <button className="restart-button" onClick={resetQuiz}>Restart Quiz</button>
        </div>
      ) : (
        <>
          <div className="progress">
            Question {currentIndex + 1} of {questionsData.length}
          </div>
          <QuestionCard
            questionText={questionsData[currentIndex].questionText}
            options={questionsData[currentIndex].options}
            onAnswer={handleAnswer}
          />
        </>
      )}
    </div>
  );
}

// App Component
function App() {
  return (
    <div className="app-background">
      <h1 className="app-title">Quiz App</h1>
      <Quiz />
    </div>
  );
}

export default App;
