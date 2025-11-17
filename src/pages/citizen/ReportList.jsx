// src/pages/citizen/ReportList.jsx
import React, { useEffect, useState } from "react";
import { Card, Spinner, Table, Button, Modal, Form } from "react-bootstrap";
import api from "../../api";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";

export default function ReportList() {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);

  const loadReports = async () => {
    try {
      const res = await api.get(`/api/report/user/${user.id}`);
      setReports(res.data || []);
    } catch (err) {
      toast.error("Failed to load reports");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this report?")) return;

    try {
      await api.delete(`/api/report/${id}`);
      toast.success("Report deleted");
      loadReports();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete");
    }
  };

  const saveEdit = async () => {
    try {
      await api.put(`/api/report/${editing._id}`, editing);
      toast.success("Report updated!");
      setEditing(null);
      loadReports();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update");
    }
  };

  if (loading) return <Spinner />;

  return (
    <>
      <Card className="shadow-sm">
        <Card.Body>
          <h5>My Reports</h5>

          <Table bordered hover responsive>
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Category</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r._id}>
                  <td>{r.title}</td>
                  <td>{r.status}</td>
                  <td>{r.category}</td>
                  <td>{new Date(r.createdAt).toLocaleString()}</td>
                  <td>
                    <Button
                      size="sm"
                      variant="outline-danger"
                      onClick={() => handleDelete(r._id)}
                    >
                      Delete
                    </Button>

                    <Button
                      size="sm"
                      className="ms-2"
                      variant="outline-primary"
                      onClick={() => setEditing(r)}
                      disabled={r.status !== "Pending"}
                    >
                      Edit
                    </Button>
                  </td>
                </tr>
              ))}
              {reports.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center text-muted">
                    No reports yet.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* ✨ EDIT MODAL */}
      <Modal show={!!editing} onHide={() => setEditing(null)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Report</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>Title</Form.Label>
              <Form.Control
                value={editing?.title || ""}
                onChange={(e) =>
                  setEditing({ ...editing, title: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={editing?.description || ""}
                onChange={(e) =>
                  setEditing({ ...editing, description: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Category</Form.Label>
              <Form.Control
                value={editing?.category || ""}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Address</Form.Label>
              <Form.Control
                value={editing?.address || ""}
                onChange={(e) =>
                  setEditing({ ...editing, address: e.target.value })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setEditing(null)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={saveEdit}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
