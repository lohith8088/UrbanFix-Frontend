// src/pages/auth/RegisterPage.jsx
import React, { useState } from 'react';
import { Card, Form, Button, Alert, Row, Col } from 'react-bootstrap';
import api from '../../api';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function RegisterPage() {
  const [step, setStep] = useState(1); // 1 = form, 2 = otp
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [otp, setOtp] = useState('');
  const [resending, setResending] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    setLoading(true);

    try {
      await api.post('/api/auth/register', form);
      setStep(2);
      setInfo('OTP sent to your email. Please check your inbox.');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    setLoading(true);

    try {
      const res = await api.post('/api/auth/verify-email-otp', {
        email: form.email,
        otp,
      });

      const { token, user } = res.data;
      localStorage.setItem('authToken', token);
      await login(form.email, form.password); // optional, but we already have token

      setInfo('Registration successful!');
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'OTP verification failed');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setError('');
    setInfo('');
    setResending(true);
    try {
      await api.post('/api/auth/resend-register-otp', {
        email: form.email,
      });
      setInfo('OTP resent to your email.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to resend OTP');
    } finally {
      setResending(false);
    }
  };

  return (
    <Row className="justify-content-center">
      <Col md={6} lg={5}>
        <Card>
          <Card.Body>
            <Card.Title className="mb-3 text-center">
              {step === 1 ? 'Register' : 'Verify Email OTP'}
            </Card.Title>

            {error && <Alert variant="danger">{error}</Alert>}
            {info && <Alert variant="info">{info}</Alert>}

            {step === 1 && (
              <Form onSubmit={handleRegisterSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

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
                  {loading ? 'Sending OTP…' : 'Register'}
                </Button>
              </Form>
            )}

            {step === 2 && (
              <Form onSubmit={handleVerifyOtp}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" value={form.email} disabled />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>OTP</Form.Label>
                  <Form.Control
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    required
                  />
                </Form.Group>

                <div className="d-flex justify-content-between mb-3">
                  <Button
                    variant="secondary"
                    onClick={handleResendOtp}
                    disabled={resending}
                  >
                    {resending ? 'Resending…' : 'Resend OTP'}
                  </Button>
                  <Button type="submit" disabled={loading}>
                    {loading ? 'Verifying…' : 'Verify & Continue'}
                  </Button>
                </div>

                <Button
                  variant="link"
                  onClick={() => setStep(1)}
                  className="p-0"
                >
                  Back to registration form
                </Button>
              </Form>
            )}
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}
