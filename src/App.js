import { useEffect, useState } from "react";
import { questions } from "./data/questions";
import QuizCard from "./components/QuizCard";
import Results from "./components/Results";

function App() {
  const [quizState, setQuizState] = useState("start"); // start | in-progress | finished
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState([]);
  const [timer, setTimer] = useState(60);

  const startQuiz = () => {
    setQuizState("in-progress");
    setCurrentIndex(0);
    setScore(0);
    setResults([]);
    setTimer(60);
  };

  // TIMER LOGIC
  
  useEffect(() => {
    if (quizState !== "in-progress") return;

    if (timer === 0) {
      // Time's up → penalty
      setScore((prev) => prev - 1);

      setResults((prev) => [
        ...prev,
        {
          question: questions[currentIndex].question,
          correctAnswer: questions[currentIndex].answer,
          userAnswer: "⏳ Time ran out",
          isCorrect: false
        }
      ]);

      // Move to next question
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex((prev) => prev + 1);
        setTimer(60);
      } else {
        setQuizState("finished");
      }

      return;
    }

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer, quizState, currentIndex]);

  // HANDLE ANSWER

  const handleAnswer = (selected) => {
    const currentQuestion = questions[currentIndex];
    const isCorrect = selected === currentQuestion.answer;

    if (isCorrect) {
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
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex((prev) => prev + 1);
        setTimer(60); // reset timer on manual answer
      } else {
        setQuizState("finished");
      }
    }, 1000);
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
        <>
          <div style={{ marginBottom: "1rem", fontSize: "1.2rem" }}>
            ⏱️ Time left: {timer}s
          </div>

          <QuizCard
            question={questions[currentIndex]}
            onAnswer={handleAnswer}
          />
        </>
      )}

      {quizState === "finished" && (
        <Results
          score={score}
          total={questions.length}
          results={results}
        />
      )}
      <Results
        score={score}
        total={questions.length}
        results={results}
        onRestart={startQuiz}
        />
    </main>
  );
}

export default App;