// src/pages/auth/LoginPage.jsx
import React, { useState } from 'react';
import { Card, Form, Button, Alert, Row, Col } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    await login(form.email, form.password); // redirects happen inside login()
  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Login failed. Check your email and password."
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <Row className="justify-content-center">
      <Col md={6} lg={5}>
        <Card>
          <Card.Body>
            <Card.Title className="mb-3 text-center">Login</Card.Title>
            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Button type="submit" className="w-100" disabled={loading}>
                {loading ? 'Logging in…' : 'Login'}
              </Button>
            </Form>

            <div className="mt-3 d-flex justify-content-between">
              <span>
                New here? <Link to="/register">Register</Link>
              </span>
              <span>
                {/* We'll wire this later when we add reset endpoints */}
                <Link to="/forgot-password">Forgot password?</Link>
              </span>
            </div>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}
