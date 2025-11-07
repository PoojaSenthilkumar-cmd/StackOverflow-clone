export const AnswerList = ({ answers }) => {
    return (
        <div>
            <h2>Answers</h2>
            <ul>
                {answers.map(answer => (
                    <li key={answer.id}>
                        <p>{answer.content}</p>
                        <p>By: {answer.author} on {new Date(answer.createdAt).toLocaleString()}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};