public interface QuestionRepository extends JpaRepository<Question, Long> {
    List<Question> findByTitleContaining(String keyword);
    List<Question> findByTags_Id(Long tagId);
}