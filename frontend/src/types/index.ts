export interface User {
    id: number;
    username: string;
    email: string;
    createdAt: string;
    updatedAt: string;
}

export interface Question {
    id: number;
    title: string;
    content: string;
    author: User;
    createdAt: string;
    updatedAt: string;
    votes: number;
    tags: Tag[];
    answerCount: number;
}

export interface Answer {
    id: number;
    content: string;
    author: User;
    createdAt: string;
    updatedAt: string;
    votes: number;
    questionId: number;
    accepted: boolean;
}

export interface Comment {
    id: number;
    content: string;
    author: User;
    createdAt: string;
    updatedAt: string;
    postId: number; // Can refer to either a question or an answer
}

export interface Vote {
    id: number;
    userId: number;
    postId: number; // Can refer to either a question or an answer
    value: number; // 1 for upvote, -1 for downvote
}

export interface Tag {
    id: number;
    name: string;
}

export interface AuthResponse {
    token: string;
    user: User;
}