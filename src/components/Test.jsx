import { useState } from "react"

function Test({question:{color,icon,questions, title}}) {
  const [answeredQuestions, setAnsweredQuestions] = useState(1);
  const [correctAnswerCount, setCorrectAnswerCount] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answerStatus, setAnswerStatus] = useState(null);
  const [statusDisabeled, setStatusDisabled] = useState(false);
  const [showNextButton, setShowNextButton] = useState(false);
  return (
    <div test-container container>
      <div className="test-content">
        <p className="test-description">Question 6 of 10</p>
        <h2 className="test-title"></h2>
        <div className="test-process container">
          <div className="test-process"></div>
        </div>
      </div>
      <div className="test-question"></div>
    </div>
  )
}

export default Test