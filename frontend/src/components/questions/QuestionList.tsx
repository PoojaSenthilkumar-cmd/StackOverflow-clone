import React, { useEffect, useState } from 'react';
import { fetchQuestions } from '../../services/api';
import QuestionItem from './QuestionItem';

const QuestionList: React.FC = () => {
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadQuestions = async () => {
            try {
                const data = await fetchQuestions();
                setQuestions(data);
            } catch (err) {
                setError('Failed to load questions');
            } finally {
                setLoading(false);
            }
        };

        loadQuestions();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h2>Questions</h2>
            <ul>
                {questions.map((question) => (
                    <QuestionItem key={question.id} question={question} />
                ))}
            </ul>
        </div>
    );
};

export default QuestionList;