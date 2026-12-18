import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Alert, InputGroup } from 'react-bootstrap';
import { createSpace, loginSpace } from '../services/api';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { FAQ_ITEMS, HOW_IT_WORKS_STEPS, PAGE_META } from '../data/seoContent';
import { setPageMeta } from '../utils/seo';

const Login = () => {
    const [code, setCode] = useState('');
    const [lockCode, setLockCode] = useState('');
    const [isLocked, setIsLocked] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const inputRef = useRef(null);
    const lockInputRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        setPageMeta(PAGE_META.home);
    }, []);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        try {
            if (!code) return;
            await loginSpace(code, isLocked ? lockCode : undefined);
            localStorage.setItem('spaceCode', code);
            navigate('/dashboard');
        } catch (err) {
            if (err.response?.data?.isLocked) {
                setIsLocked(true);
                setError('This space is locked. Enter the lock code.');
                setTimeout(() => lockInputRef.current?.focus(), 100);
            } else {
                setError(err.response?.data?.message || 'Login failed');
            }
        }
    };

    const handleCreate = async () => {
        try {
            if (!code) {
                inputRef.current?.focus();
                setError("Please enter a name for your new space below");
                return;
            }
            const res = await createSpace(code);
            const newCode = res.data.code;
            localStorage.setItem('spaceCode', newCode);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Could not create space');
        }
    };

    return (
        <main className="d-flex flex-column flex-grow-1">
            <section aria-labelledby="hero-heading" className="d-flex align-items-center justify-content-center min-vh-100 py-4">
                <Container>
                    <Row className="w-100 mx-0 justify-content-center">
                        <Col md={8} lg={6} xl={4}>
                            <div className="glass-card text-center">
                                <h1 id="hero-heading" className="mb-3 fw-bold">FilesPad</h1>
                                <p className="text-secondary mb-4">
                                    Temporary file &amp; text sharing across devices without signup.
                                </p>

                                {error && <Alert variant="danger" role="alert">{error}</Alert>}

                                <Form onSubmit={handleLogin} className="mb-4">
                                    <Form.Group className="mb-3" controlId="space-code-input">
                                        <Form.Label className="visually-hidden">Space Name or Passcode</Form.Label>
                                        <InputGroup>
                                            <Form.Control
                                                ref={inputRef}
                                                type={showPassword ? "text" : "password"}
                                                placeholder="Enter Space Name"
                                                value={code}
                                                onChange={(e) => setCode(e.target.value.toUpperCase())}
                                                className="bg-transparent text-center fw-bold fs-5 shadow-none-focus custom-placeholder"
                                                maxLength={20}
                                                style={{ borderRight: 'none' }}
                                                autoComplete="off"
                                                disabled={isLocked}
                                            />
                                            <button
                                                type="button"
                                                className="input-group-text bg-transparent border-start-0"
                                                style={{
                                                    cursor: 'pointer',
                                                    border: '3px solid #000000',
                                                    borderLeft: 'none'
                                                }}
                                                onClick={() => setShowPassword(!showPassword)}
                                                aria-label={showPassword ? 'Hide space name' : 'Show space name'}
                                                aria-pressed={showPassword}
                                            >
                                                {showPassword ? <FaEyeSlash size={20} aria-hidden="true" /> : <FaEye size={20} aria-hidden="true" />}
                                            </button>
                                        </InputGroup>
                                    </Form.Group>

                                    {isLocked && (
                                        <Form.Group className="mb-3 fade-in" controlId="lock-code-input">
                                            <Form.Label className="visually-hidden">Space Lock Code</Form.Label>
                                            <Form.Control
                                                ref={lockInputRef}
                                                type="password"
                                                placeholder="Enter Lock Code"
                                                value={lockCode}
                                                onChange={(e) => setLockCode(e.target.value)}
                                                className="bg-transparent text-center fw-bold fs-6 shadow-none-focus custom-placeholder"
                                                style={{ border: '3px solid #cc0000' }}
                                                autoComplete="off"
                                            />
                                        </Form.Group>
                                    )}

                                    <Button
                                        variant={isLocked ? "danger" : "primary"}
                                        type="submit"
                                        className="w-100 btn-custom py-2 fw-bold"
                                        disabled={!code || (isLocked && !lockCode)}
                                    >
                                        {isLocked ? 'Unlock & Join' : 'Join Space'}
                                    </Button>
                                </Form>

                                <div className="d-flex align-items-center mb-4">
                                    <div className="flex-grow-1 border-bottom border-secondary opacity-25"></div>
                                    <span className="mx-3 text-secondary small">OR</span>
                                    <div className="flex-grow-1 border-bottom border-secondary opacity-25"></div>
                                </div>

                                <Button
                                    variant="primary"
                                    className="w-100 btn-custom py-2 fw-bold"
                                    onClick={handleCreate}
                                    disabled={isLocked}
                                >
                                    Create New Space
                                </Button>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            <Container className="pb-5">
                <Row className="justify-content-center">
                    <Col lg={10} xl={9}>
                        <section aria-labelledby="how-it-works-heading" className="glass-card mb-4">
                            <h2 id="how-it-works-heading" className="h4 fw-bold mb-2">
                                How Temporary File &amp; Text Sharing Works
                            </h2>
                            <p className="text-secondary mb-4">
                                Move files, notes, links, and code snippets between your computer and mobile phone using custom temporary Spaces—no account or registration needed.
                            </p>
                            <Row className="g-3">
                                {HOW_IT_WORKS_STEPS.map((step) => (
                                    <Col key={step.title} sm={6} lg={3}>
                                        <article className="file-card h-100">
                                            <h3 className="h6 fw-bold mb-2">{step.title}</h3>
                                            <p className="text-secondary small mb-0">{step.description}</p>
                                        </article>
                                    </Col>
                                ))}
                            </Row>
                        </section>

                        <section aria-labelledby="faq-heading" className="glass-card">
                            <h2 id="faq-heading" className="h4 fw-bold mb-3">
                                Frequently Asked Questions
                            </h2>
                            <div>
                                {FAQ_ITEMS.map((item) => (
                                    <details key={item.question} className="faq-item py-2">
                                        <summary className="fw-bold py-1">{item.question}</summary>
                                        <p className="text-secondary small mb-2 mt-1">{item.answer}</p>
                                    </details>
                                ))}
                            </div>
                        </section>
                    </Col>
                </Row>
            </Container>

            <footer className="text-center text-secondary small pb-4 px-3">
                FilesPad — Account-free temporary Spaces for cross-device file and text sharing.
            </footer>
        </main>
    );
};

export default Login;
