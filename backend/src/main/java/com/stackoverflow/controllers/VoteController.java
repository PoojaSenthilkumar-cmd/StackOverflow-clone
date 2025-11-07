public class VoteController {

    private final VoteService voteService;

    public VoteController(VoteService voteService) {
        this.voteService = voteService;
    }

    @PostMapping("/posts/{postId}/votes")
    public ResponseEntity<Vote> createVote(@PathVariable Long postId, @RequestBody Vote vote) {
        Vote createdVote = voteService.createVote(postId, vote);
        return new ResponseEntity<>(createdVote, HttpStatus.CREATED);
    }

    @GetMapping("/posts/{postId}/votes")
    public ResponseEntity<List<Vote>> getVotesByPostId(@PathVariable Long postId) {
        List<Vote> votes = voteService.getVotesByPostId(postId);
        return new ResponseEntity<>(votes, HttpStatus.OK);
    }

    @PutMapping("/votes/{voteId}")
    public ResponseEntity<Vote> updateVote(@PathVariable Long voteId, @RequestBody Vote vote) {
        Vote updatedVote = voteService.updateVote(voteId, vote);
        return new ResponseEntity<>(updatedVote, HttpStatus.OK);
    }

    @DeleteMapping("/votes/{voteId}")
    public ResponseEntity<Void> deleteVote(@PathVariable Long voteId) {
        voteService.deleteVote(voteId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}