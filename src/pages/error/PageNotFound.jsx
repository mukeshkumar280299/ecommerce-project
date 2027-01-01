import { Link } from 'react-router';
import { Header } from '../../component/Header';
import './PageNotFound.css';
import { Footer } from '../../component/Footer';

export function PageNotFound({ cart }) {
    return (
        <>
            <link rel="icon" type="image/svg+xml" href="/images/home-favicon.png" />
            <title>404 Page Not Found</title>

            <Header cart={cart} />
            <div className="not-found">
                <h1>404</h1>
                <h2>Page Not Found</h2>
                <p>Sorry, that page does not exist.</p>
                <Link to="/" className="home-btn">
                    Back to Home
                </Link>
            </div>

            <Footer />
        </>
    );
}