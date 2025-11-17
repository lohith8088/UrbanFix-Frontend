// src/pages/ProfilePage.jsx
import React, { useEffect, useState } from "react";
import { Card, Form, Button, Spinner } from "react-bootstrap";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [reportCount, setReportCount] = useState(0);
  const [saving, setSaving] = useState(false);
  const [loadingReports, setLoadingReports] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadReportsCount = async () => {
      try {
        const res = await api.get(`/api/report/user/${user.id}`);
        setReportCount(res.data.length || 0);
      } catch (err) {
        console.error("Failed to load report count", err);
      } finally {
        setLoadingReports(false);
      }
    };
    loadReportsCount();
  }, [user.id]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const res = await api.put("/api/auth/profile", { name });
      setMessage("Name updated successfully.");

      // Optional: update local storage so header shows new name on next reload
      const updatedUser = res.data.user;
      const stored = localStorage.getItem("user");
      if (stored) {
        localStorage.setItem("user", JSON.stringify(updatedUser));
      }
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Failed to update name.");
    } finally {
      setSaving(false);
    }
  };

  if (!user) return <p>You need to be logged in.</p>;

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <h3 className="mb-3">My Profile</h3>
        <hr />

        <div className="mb-3">
          <strong>Email:</strong> <span className="ms-2">{user.email}</span>
        </div>

        <div className="mb-3">
          <strong>Role:</strong> <span className="ms-2">{user.role}</span>
        </div>

        <div className="mb-3">
          <strong>Reports created:</strong>{" "}
          {loadingReports ? <Spinner size="sm" /> : reportCount}
        </div>

        <Form onSubmit={handleSave}>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </Form.Group>

          {message && <p className="text-muted">{message}</p>}

          <Button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Name"}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}
