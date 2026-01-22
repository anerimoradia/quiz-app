import { useState } from "react";
import { questions } from "./data/questions";
import QuizCard from "./components/QuizCard";

function App() {
  const [quizState, setQuizState] = useState("start"); // start | in-progress | finished
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);

  const startQuiz = () => {
    setQuizState("in-progress");
    setCurrentIndex(0);
    setScore(0);
  };

  const handleAnswer = (selected) => {
    const correct = questions[currentIndex].answer;

    if(selected === correct){
      setScore((prev) => prev + 1);
    }

    setTimeout(() => {
      if(currentIndex + 1 < questions.length) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        setQuizState("finished");
      }
    }, 1000)
  }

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
        <section>
          <h1>Quiz Finished</h1>
          <p>Results screen coming soon.</p>
        </section>
      )}
    </main>
  );
}

export default App;