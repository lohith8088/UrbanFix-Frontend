import React from "react";
import { Card, Row, Col, Badge } from "react-bootstrap";
import {
  FaMapMarkedAlt,
  FaCheckCircle,
  FaCamera,
  FaEnvelope,
  FaMobileAlt,
  FaCode,
  FaUsersCog,
} from "react-icons/fa";

export default function AboutPage() {
  return (
    <div className="mb-5">
      {/* Hero Section */}
      <Card className="p-5 shadow-sm border-0 text-center bg-dark text-light">
        <h1 className="fw-bold">UrbanFix</h1>
        <h5 className="mt-2">Street Issue Reporting & Management System</h5>
        <p className="mt-3 mb-0 text-secondary">
          Bridging the gap between citizens and municipal authorities for
          faster resolution of civic problems.
        </p>
      </Card>

      {/* Mission Section */}
      <Card className="p-4 mt-4 shadow-sm">
        <h3 className="fw-bold text-primary">Our Mission</h3>
        <p className="mt-2">
          UrbanFix empowers citizens to report issues like potholes, broken
          streetlights, drainage problems and more — all with just a few clicks.
          Our goal is to improve transparency, accountability, and response
          time in urban maintenance.
        </p>
      </Card>

      {/* Workflow */}
      <Card className="p-4 mt-4 shadow-sm">
        <h3 className="fw-bold text-primary">How it Works</h3>

        <Row className="mt-4 g-4 text-center">
          <Col md={4}>
            <FaCamera size={40} className="text-primary" />
            <h5 className="mt-3">1. Citizen Reports Issue</h5>
            <p>Upload image, add description, & auto-capture location.</p>
          </Col>

          <Col md={4}>
            <FaUsersCog size={40} className="text-warning" />
            <h5 className="mt-3">2. Admin Validates</h5>
            <p>Admins approve, reject, or assign reports to authorities.</p>
          </Col>

          <Col md={4}>
            <FaCheckCircle size={40} className="text-success" />
            <h5 className="mt-3">3. Issue Resolved</h5>
            <p>Status updates & transparency for citizens.</p>
          </Col>
        </Row>
      </Card>

      {/* Features */}
      <Card className="p-4 mt-4 shadow-sm">
        <h3 className="fw-bold text-primary">Key Features</h3>
        <Row className="mt-3 g-3">
          <Col md={6}>
            <Badge bg="primary">📍 GPS Location Tracking</Badge>
          </Col>
          <Col md={6}>
            <Badge bg="success">📸 Image Upload Support</Badge>
          </Col>
          <Col md={6}>
            <Badge bg="warning">🔐 Email-based OTP Login</Badge>
          </Col>
          <Col md={6}>
            <Badge bg="info">📊 Status Monitoring Dashboard</Badge>
          </Col>
          <Col md={6}>
            <Badge bg="dark">🗺️ Interactive Issue Map</Badge>
          </Col>
          <Col md={6}>
            <Badge bg="secondary">📨 Automated Email Alerts</Badge>
          </Col>
        </Row>
      </Card>

      {/* Tech Stack */}
      <Card className="p-4 mt-4 shadow-sm">
        <h3 className="fw-bold text-primary">Technology Stack</h3>
        <Row className="mt-3 text-center g-3">
          <Col md={3}><FaCode size={32} /><div>Node.js + Express</div></Col>
          <Col md={3}><FaCode size={32} /><div>React.js (Bootstrap)</div></Col>
          <Col md={3}><FaCode size={32} /><div>MongoDB Atlas</div></Col>
          <Col md={3}><FaEnvelope size={32} /><div>Nodemailer + Cloudinary</div></Col>
        </Row>
      </Card>

      {/* Footer */}
      <Card className="mt-4 p-4 text-center shadow-sm">
        <p className="mb-1 fw-bold">Made with ❤️ using MERN Stack</p>
        <small className="text-muted">Empowering Smart Cities & Responsible Citizens</small>
      </Card>
    </div>
  );
}
