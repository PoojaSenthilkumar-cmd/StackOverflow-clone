import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Header from './components/shared/Header';
import Footer from './components/shared/Footer';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Profile from './components/auth/Profile';
import QuestionList from './components/questions/QuestionList';
import QuestionDetail from './components/questions/QuestionDetail';
import QuestionForm from './components/questions/QuestionForm';
import AnswerList from './components/answers/AnswerList';
import AnswerForm from './components/answers/AnswerForm';
import CommentForm from './components/comments/CommentForm';
import VoteButtons from './components/voting/VoteButtons';
import TagList from './components/shared/TagList';

const App: React.FC = () => {
    return (
        <Router>
            <Header />
            <Switch>
                <Route path="/login" component={Login} />
                <Route path="/register" component={Register} />
                <Route path="/profile" component={Profile} />
                <Route path="/questions/new" component={QuestionForm} />
                <Route path="/questions/:id" component={QuestionDetail} />
                <Route path="/questions" component={QuestionList} />
                <Route path="/answers/:questionId/new" component={AnswerForm} />
                <Route path="/answers/:questionId" component={AnswerList} />
                <Route path="/comments" component={CommentForm} />
                <Route path="/votes" component={VoteButtons} />
                <Route path="/tags" component={TagList} />
            </Switch>
            <Footer />
        </Router>
    );
};

export default App;