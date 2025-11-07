public interface TagRepository extends JpaRepository<Tag, Long> {
    List<Tag> findByName(String name);
}