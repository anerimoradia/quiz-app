import { useState, useEffect } from "react";

function QuizCard({ question, onAnswer }) {
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        setSelected(null);
    }, [question]);

    const handleClick = (option) => {
        setSelected(option);
        onAnswer(option);
    };

    const getButtonClass = (option) => {
        if(!selected) return "";

        if(option === question.answer) return "correct";
        if(option === selected) return "incorrect";

        return "";
    };

    return(
        <div className="quiz-card">
            <h2 className="question">{question.question}</h2>
            <div className = "options">
                {question.options.map((option) => (
                    <button
                        key={option}
                        className={`option-btn ${getButtonClass(option)}`}
                        disabled={!!selected}
                        onClick={() => handleClick(option)}
                    >
                        {option}
                    </button>
                ))}
            </div>
        </div>
    );
}
export default QuizCard;