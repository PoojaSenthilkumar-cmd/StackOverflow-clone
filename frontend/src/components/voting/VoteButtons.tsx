export const VoteButtons = ({ postId, votes, userVote, onVote }) => {
    const handleUpvote = () => {
        onVote(postId, 'upvote');
    };

    const handleDownvote = () => {
        onVote(postId, 'downvote');
    };

    return (
        <div>
            <button onClick={handleUpvote} disabled={userVote === 'upvote'}>
                Upvote {votes.upvotes}
            </button>
            <button onClick={handleDownvote} disabled={userVote === 'downvote'}>
                Downvote {votes.downvotes}
            </button>
        </div>
    );
};