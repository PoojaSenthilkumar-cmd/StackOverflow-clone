import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getQuestionDetails } from '../../services/api';
import AnswerList from '../answers/AnswerList';
import CommentForm from '../comments/CommentForm';
import VoteButtons from '../voting/VoteButtons';

const QuestionDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [question, setQuestion] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchQuestionDetails = async () => {
            try {
                const data = await getQuestionDetails(id);
                setQuestion(data);
            } catch (error) {
                console.error('Error fetching question details:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchQuestionDetails();
    }, [id]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!question) {
        return <div>Question not found.</div>;
    }

    return (
        <div>
            <h1>{question.title}</h1>
            <p>{question.content}</p>
            <p>Asked by: {question.author} on {new Date(question.createdAt).toLocaleString()}</p>
            <VoteButtons postId={question.id} votes={question.votes} />
            <AnswerList questionId={question.id} />
            <CommentForm postId={question.id} />
        </div>
    );
};

export default QuestionDetail;