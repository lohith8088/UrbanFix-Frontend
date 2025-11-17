// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Container, Navbar, Nav } from "react-bootstrap";

import { useAuth } from "./context/AuthContext";

// Pages
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import CitizenDashboard from "./pages/citizen/CitizenDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProfilePage from "./pages/ProfilePage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";

// Icons
import {
  FaUserCircle,
  FaHome,
  FaSignInAlt,
  FaUserPlus,
  FaSignOutAlt,
  FaTachometerAlt,
  FaCog,
} from "react-icons/fa";

function AppNavbar() {
  const { user, logout } = useAuth();

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-4 shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <FaHome className="me-2" />
          UrbanFix
        </Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav.Link as={Link} to="/about" className="ms-auto align-items-center">
            About
          </Nav.Link>
          <Nav.Link as={Link} to="/contact" className="ms-auto align-items-center">
            Contact
          </Nav.Link>
          <Nav className="ms-auto align-items-center">
            {user?.role === "citizen" && (
              <Nav.Link
                as={Link}
                to="/dashboard"
                className="d-flex align-items-center"
              >
                <FaTachometerAlt className="me-1" />
                Dashboard
              </Nav.Link>
            )}

            {user?.role === "admin" && (
              <Nav.Link
                as={Link}
                to="/admin"
                className="d-flex align-items-center"
              >
                <FaCog className="me-1" />
                Admin Panel
              </Nav.Link>
            )}

            {/* Profile Icon */}
            {user && (
              <Nav.Link
                as={Link}
                to="/profile"
                title="My Profile"
                style={{ fontSize: "1.6rem", paddingRight: "1rem" }}
                className="d-flex align-items-center"
              >
                <FaUserCircle />
              </Nav.Link>
            )}

            {user ? (
              <Nav.Link onClick={logout} className="d-flex align-items-center">
                <FaSignOutAlt className="me-1" />
                Logout
              </Nav.Link>
            ) : (
              <>
                <Nav.Link
                  as={Link}
                  to="/login"
                  className="d-flex align-items-center"
                >
                  <FaSignInAlt className="me-1" />
                  Login
                </Nav.Link>
                <Nav.Link
                  as={Link}
                  to="/register"
                  className="d-flex align-items-center"
                >
                  <FaUserPlus className="me-1" />
                  Register
                </Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default function App() {
  return (
    <>
      <AppNavbar />

      <Container>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route path="/dashboard" element={<CitizenDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </Container>
    </>
  );
}
