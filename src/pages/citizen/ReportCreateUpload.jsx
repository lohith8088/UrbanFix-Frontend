import React, { useState } from "react";
import { Form, Button, Spinner, Alert } from "react-bootstrap";
import api from "../../api";
import ReportCreateForm from "./ReportCreateForm";

export default function ReportCreateUpload() {
  const [step, setStep] = useState(1);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Correct way to read the file input
    const filesInput = e.target.elements.files;
    if (!filesInput || !filesInput.files.length) {
      setError("Please select at least one file.");
      setLoading(false);
      return;
    }

    const formData = new FormData();
    Array.from(filesInput.files).forEach((file) => {
      formData.append("files", file);
    });

    try {
      const res = await api.post("/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setUploadedFiles(res.data.fileURLs || []);
      setStep(2);
    } catch (err) {
      console.error("Upload error:", err);
      setError("Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (step === 2) {
    return (
      <ReportCreateForm
        uploadedFiles={uploadedFiles}
        goBack={() => setStep(1)}
      />
    );
  }

  return (
    <>
      <h4>Step 1: Upload Photos / Videos</h4>
      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleUpload}>
        <Form.Group className="mb-3">
          <Form.Label>Select files (images/videos)</Form.Label>
          <Form.Control type="file" name="files" multiple required />
        </Form.Group>

        <Button type="submit" disabled={loading}>
          {loading ? <Spinner size="sm" /> : "Upload & Continue"}
        </Button>
      </Form>
    </>
  );
}
