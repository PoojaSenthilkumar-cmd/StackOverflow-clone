export const API_BASE_URL = 'http://localhost:8080/api';

export const fetchQuestions = async () => {
    const response = await fetch(`${API_BASE_URL}/questions`);
    if (!response.ok) {
        throw new Error('Failed to fetch questions');
    }
    return response.json();
};

export const fetchQuestionById = async (id) => {
    const response = await fetch(`${API_BASE_URL}/questions/${id}`);
    if (!response.ok) {
        throw new Error('Failed to fetch question');
    }
    return response.json();
};

export const createQuestion = async (questionData) => {
    const response = await fetch(`${API_BASE_URL}/questions`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(questionData),
    });
    if (!response.ok) {
        throw new Error('Failed to create question');
    }
    return response.json();
};

export const fetchTags = async () => {
    const response = await fetch(`${API_BASE_URL}/tags`);
    if (!response.ok) {
        throw new Error('Failed to fetch tags');
    }
    return response.json();
};