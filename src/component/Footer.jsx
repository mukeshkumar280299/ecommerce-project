import './Footer.css';

export function Footer() {
    return (
        <>
            <footer className="footer">
                <p className="footer__help">Need assistance? We are here to help.</p>
                <p className="footer__copy">
                    © {new Date().getFullYear()} Shoply. All rights reserved.
                </p>
            </footer>
        </>
    );
}