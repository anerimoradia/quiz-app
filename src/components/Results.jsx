function Results({ score, total, results }) {
    return (
        <div className="results">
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
        </div>
    );
}

export default Results;