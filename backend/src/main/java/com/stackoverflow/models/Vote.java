public class Vote {
    private Long id;
    private Long userId;
    private Long postId;
    private boolean upvote;

    // Constructors
    public Vote() {}

    public Vote(Long userId, Long postId, boolean upvote) {
        this.userId = userId;
        this.postId = postId;
        this.upvote = upvote;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Long getPostId() {
        return postId;
    }

    public void setPostId(Long postId) {
        this.postId = postId;
    }

    public boolean isUpvote() {
        return upvote;
    }

    public void setUpvote(boolean upvote) {
        this.upvote = upvote;
    }
}