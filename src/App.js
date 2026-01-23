import { useState } from "react";
import { questions } from "./data/questions";
import QuizCard from "./components/QuizCard";
import Results from "./components/Results";

function App() {
  const [quizState, setQuizState] = useState("start"); // start | in-progress | finished
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState([]);

  const startQuiz = () => {
    setQuizState("in-progress");
    setCurrentIndex(0);
    setScore(0);
  };

  const handleAnswer = (selected) => {
    const currentQuestion = questions[currentIndex];
    const isCorrect = selected === currentQuestion.answer;

    if(isCorrect){
      setScore((prev) => prev + 1);
    }

    setResults((prev) => [
      ...prev,
      {
        question: currentQuestion.question,
        correctAnswer: currentQuestion.answer,
        userAnswer: selected,
        isCorrect
      }
    ]);

    setTimeout(() => {
      if(currentIndex + 1 < questions.length) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        setQuizState("finished");
      }
    }, 1000)
  };

  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui" }}>
      {quizState === "start" && (
        <section>
          <h1>Quiz App</h1>
          <p>Test your JavaScript knowledge with this quick quiz.</p>
          <button onClick={startQuiz}>Start Quiz</button>
        </section>
      )}

      {quizState === "in-progress" && (
        <section>
          <h2>Question {currentIndex + 1}</h2>
          <p>{questions[currentIndex].question}</p>
          <p style={{ opacity: 0.5 }}>(Answer UI coming next step)</p>
        </section>
      )}

      {quizState === "finished" && (
        <Results
          score={score}
          total={questions.length}
          results={results}
          />
      )}
    </main>
  );
}

export default App;