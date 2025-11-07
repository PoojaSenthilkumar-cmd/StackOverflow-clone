export const AnswerForm: React.FC<{ questionId: number }> = ({ questionId }) => {
    const [answer, setAnswer] = React.useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // Add API call to submit the answer
        // Example: await api.submitAnswer(questionId, answer);
        setAnswer('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Write your answer here..."
                required
            />
            <button type="submit">Submit Answer</button>
        </form>
    );
};