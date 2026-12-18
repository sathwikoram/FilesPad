import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { PAGE_META } from '../data/seoContent';
import { setPageMeta } from '../utils/seo';

const NotFound = () => {
    useEffect(() => {
        setPageMeta(PAGE_META.notFound);
    }, []);

    return (
        <main className="d-flex align-items-center justify-content-center flex-grow-1 py-5">
            <Container>
                <Row className="justify-content-center">
                    <Col md={8} lg={6} xl={4}>
                        <div className="glass-card text-center">
                            <h1 className="mb-3 fw-bold">404</h1>
                            <p className="text-secondary mb-4">
                                The page you requested does not exist.
                            </p>
                            <Link to="/" className="btn btn-primary btn-custom w-100 py-2 fw-bold">
                                Back to FilesPad
                            </Link>
                        </div>
                    </Col>
                </Row>
            </Container>
        </main>
    );
};

export default NotFound;
