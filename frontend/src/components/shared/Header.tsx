export const Header: React.FC = () => {
    return (
        <header>
            <h1>Stack Overflow Clone</h1>
            <nav>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/questions">Questions</a></li>
                    <li><a href="/login">Login</a></li>
                    <li><a href="/register">Register</a></li>
                    <li><a href="/profile">Profile</a></li>
                </ul>
            </nav>
        </header>
    );
};