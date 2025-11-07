export const Footer: React.FC = () => {
    return (
        <footer>
            <div className="footer-content">
                <p>&copy; {new Date().getFullYear()} Stack Overflow Clone. All rights reserved.</p>
                <p>
                    <a href="/about">About</a> | <a href="/contact">Contact</a> | <a href="/privacy">Privacy Policy</a>
                </p>
            </div>
        </footer>
    );
};