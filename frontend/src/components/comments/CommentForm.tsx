export const CommentForm: React.FC<{ postId: number; onCommentSubmit: () => void }> = ({ postId, onCommentSubmit }) => {
    const [comment, setComment] = React.useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Add logic to submit the comment to the backend
        // After submission, reset the comment input and call onCommentSubmit
        setComment('');
        onCommentSubmit();
    };

    return (
        <form onSubmit={handleSubmit}>
            <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add a comment..."
                required
            />
            <button type="submit">Submit</button>
        </form>
    );
};