function Results({ score, total, results, onRestart }) {
    return (
        <div className="results-card">
            <h1>Quiz Finished</h1>
            <p>Your Score: {score} / {total} </p>

            <h2>Summary</h2>

            <ul>
                {results.map((item, index) => (
                    <li key={index} className={item.isCorrect ? "correct-item" : "incorrect-item"}>
                        <strong>Q{index + 1}: </strong> {item.question}
                        <br />
                        <span>Your answer: {item.userAnswer}</span>
                        <br />
                        <span>Correct answer: {item.correctAnswer}</span>
                    </li>
                ))}
            </ul>
            <button className="restart-btn" onClick={onRestart}>
                Restart Quiz
            </button>
        </div>
    );
}

export default Results;