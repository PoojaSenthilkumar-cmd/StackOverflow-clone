public interface VoteRepository extends JpaRepository<Vote, Long> {
    List<Vote> findByPostId(Long postId);
    Optional<Vote> findByPostIdAndUserId(Long postId, Long userId);
}