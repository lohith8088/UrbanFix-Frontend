import React, { useState } from "react";
import api from "../../api";
import { useAuth } from "../../context/AuthContext";
import { Form, Button, Spinner, Alert } from "react-bootstrap";

export default function ReportCreateForm({ uploadedFiles, goBack }) {
  const { user } = useAuth();
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);
  const [info, setInfo] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setInfo("");
    setError("");

    try {
      const res = await api.post("/api/report", {
        ...form,
        photoURLs: uploadedFiles.filter((x) =>
          x.match(/\.(jpg|jpeg|png|gif|webp)$/i)
        ),
        videoURLs: uploadedFiles.filter((x) => x.match(/\.(mp4|mov|webm)$/i)),
        createdBy: user.id,
      });

      console.log("Report created:", res.data);
      setInfo("Report submitted successfully!");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to submit report.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h4>Step 2: Issue Details</h4>
      <Button size="sm" variant="secondary" onClick={goBack} className="mb-3">
        ← Back to Upload
      </Button>

      {info && <Alert variant="success">{info}</Alert>}
      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-2">
          <Form.Label>Title</Form.Label>
          <Form.Control
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            name="description"
            rows={3}
            value={form.description}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Category</Form.Label>
          <Form.Select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Choose...</option>
            <option value="Pothole">Pothole</option>
            <option value="Garbage">Garbage</option>
            <option value="Streetlight">Streetlight</option>
            <option value="Drainage">Drainage</option>
            <option value="Other">Other</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Address</Form.Label>
          <Form.Control
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="e.g. 3rd Cross, MG Road, Bengaluru"
            required
          />
        </Form.Group>

        <Button type="submit" disabled={loading}>
          {loading ? <Spinner size="sm" /> : "Submit Report"}
        </Button>
      </Form>
    </>
  );
}
