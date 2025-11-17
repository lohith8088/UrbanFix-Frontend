import React, { useState, useEffect, useMemo } from "react";
import {
  Row,
  Col,
  Card,
  Badge,
  Table,
  Button,
  Form,
  Spinner,
  Modal,
  Alert,
  Tabs,
  Tab,
} from "react-bootstrap";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import ReportsLeafletMap from "../../components/ReportsLeafletMap";

import api from "../../api";
import { useAuth } from "../../context/AuthContext";
import "leaflet/dist/leaflet.css";

// ---------- Small components (no hooks) ----------

function StatusBadge({ status }) {
  const variant =
    status === "Resolved"
      ? "success"
      : status === "Approved"
      ? "primary"
      : status === "Rejected"
      ? "danger"
      : status === "Ongoing"
      ? "warning"
      : "secondary";
  return <Badge bg={variant}>{status}</Badge>;
}

function StatsCards({ reports }) {
  const total = reports.length;
  const counts = reports.reduce((acc, r) => {
    acc[r.status] = (acc[r.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <Row className="mb-3">
      <Col md={3}>
        <Card className="shadow-sm">
          <Card.Body>
            <Card.Title>Total Reports</Card.Title>
            <Card.Text className="display-6">{total}</Card.Text>
          </Card.Body>
        </Card>
      </Col>
      <Col md={3}>
        <Card className="shadow-sm">
          <Card.Body>
            <Card.Title>Approved</Card.Title>
            <Card.Text className="display-6">{counts.Approved || 0}</Card.Text>
          </Card.Body>
        </Card>
      </Col>
      <Col md={3}>
        <Card className="shadow-sm">
          <Card.Body>
            <Card.Title>Resolved</Card.Title>
            <Card.Text className="display-6">{counts.Resolved || 0}</Card.Text>
          </Card.Body>
        </Card>
      </Col>
      <Col md={3}>
        <Card className="shadow-sm">
          <Card.Body>
            <Card.Title>Rejected</Card.Title>
            <Card.Text className="display-6">{counts.Rejected || 0}</Card.Text>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}

function ReportDetail({ report }) {
  if (!report) return null;
  return (
    <>
      <h5>{report.title}</h5>
      <p>
        <StatusBadge status={report.status} />{" "}
        <span className="text-muted ms-2">{report.category}</span>
      </p>
      <p>
        <strong>Address:</strong> {report.address}
      </p>
      <p>{report.description}</p>

      {report.photoURLs?.length > 0 && (
        <>
          <h6>Images</h6>
          <div className="d-flex flex-wrap gap-2">
            {report.photoURLs.map((url) => (
              <img
                key={url}
                src={url}
                style={{ width: "140px", borderRadius: "6px" }}
                alt=""
              />
            ))}
          </div>
        </>
      )}

      {report.videoURLs?.length > 0 && (
        <>
          <h6 className="mt-3">Videos</h6>
          {report.videoURLs.map((url) => (
            <video key={url} src={url} width="250" controls />
          ))}
        </>
      )}

      <hr />
      <p className="text-muted" style={{ fontSize: "0.8rem" }}>
        Created: {new Date(report.createdAt).toLocaleString()}
        <br />
        Last updated: {new Date(report.updatedAt).toLocaleString()}
      </p>
    </>
  );
}

// ---------- Reports table (uses hooks inside component) ----------

function ReportsTable({
  reports,
  refresh,
  loading,
  setLoading,
  error,
  setError,
}) {
  const { user } = useAuth();
  const [selected, setSelected] = useState(null);

  const [filters, setFilters] = useState({
    status: "",
    category: "",
    search: "",
  });

  const filteredReports = useMemo(() => {
    return reports.filter((r) => {
      if (filters.status && r.status !== filters.status) return false;
      if (filters.category && r.category !== filters.category) return false;
      if (
        filters.search &&
        !(
          r.title.toLowerCase().includes(filters.search.toLowerCase()) ||
          r.description.toLowerCase().includes(filters.search.toLowerCase())
        )
      )
        return false;
      return true;
    });
  }, [reports, filters]);

  const handleAction = async (reportId, action) => {
    try {
      setLoading(true);
      setError("");

      if (action === "approve") {
        await api.put(`/api/admin/report/${reportId}/approve`, {
          adminId: user.id,
        });
      } else if (action === "reject") {
        await api.put(`/api/admin/report/${reportId}/reject`, {
          adminId: user.id,
        });
      } else if (action === "resolved" || action === "ongoing") {
        await api.put(`/api/report/${reportId}/status`, {
          status: action === "resolved" ? "Resolved" : "Ongoing",
          adminId: user.id,
        });
      }

      await refresh();
    } catch (err) {
      console.error("Admin action error:", err);
      setError(err.response?.data?.message || "Action failed");
    } finally {
      setLoading(false);
    }
  };

  const categories = Array.from(
    new Set(reports.map((r) => r.category).filter(Boolean))
  );

  return (
    <>
      <Card className="mb-3 shadow-sm">
        <Card.Body>
          <Row className="g-2">
            <Col md={4}>
              <Form.Group>
                <Form.Label>Status</Form.Label>
                <Form.Select
                  value={filters.status}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, status: e.target.value }))
                  }
                >
                  <option value="">All</option>
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Ongoing">Ongoing</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group>
                <Form.Label>Category</Form.Label>
                <Form.Select
                  value={filters.category}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, category: e.target.value }))
                  }
                >
                  <option value="">All</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group>
                <Form.Label>Search</Form.Label>
                <Form.Control
                  placeholder="Search title/description"
                  value={filters.search}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, search: e.target.value }))
                  }
                />
              </Form.Group>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {error && <Alert variant="danger">{error}</Alert>}

      <Card className="shadow-sm">
        <Card.Body>
          {loading ? (
            <Spinner />
          ) : (
            <Table striped bordered hover responsive size="sm">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>User</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredReports.map((r) => (
                  <tr key={r._id}>
                    <td>{r.title}</td>
                    <td>{r.category}</td>
                    <td>
                      <StatusBadge status={r.status} />
                    </td>
                    <td>{r.createdBy?.name || "Unknown"}</td>
                    <td>{new Date(r.createdAt).toLocaleString()}</td>
                    <td>
                      <div className="d-flex flex-wrap gap-1">
                        <Button
                          variant="outline-secondary"
                          size="sm"
                          onClick={() => setSelected(r)}
                        >
                          View
                        </Button>
                        <Button
                          variant="outline-success"
                          size="sm"
                          onClick={() => handleAction(r._id, "approve")}
                          disabled={
                            r.status === "Approved" || r.status === "Resolved"
                          }
                        >
                          Approve
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleAction(r._id, "reject")}
                          disabled={r.status === "Rejected"}
                        >
                          Reject
                        </Button>
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => handleAction(r._id, "resolved")}
                          disabled={r.status === "Resolved"}
                        >
                          Mark Resolved
                        </Button>
                        <Button
                          variant="outline-warning"
                          size="sm"
                          onClick={() => handleAction(r._id, "ongoing")}
                          disabled={r.status === "Ongoing"}
                        >
                          Mark Ongoing
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredReports.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center text-muted">
                      No reports found with selected filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      <Modal show={!!selected} onHide={() => setSelected(null)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Report Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <ReportDetail report={selected} />
        </Modal.Body>
      </Modal>
    </>
  );
}

// ---------- Users table (no hooks) ----------

function UsersTable({ users, reports }) {
  const getReportCount = (userId) =>
    reports.filter((r) => {
      const createdById =
        typeof r.createdBy === "object" ? r.createdBy?._id : r.createdBy;
      return String(createdById) === String(userId);
    }).length;

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <h5>Users</h5>
        <Table striped bordered hover responsive size="sm">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Reports</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>{getReportCount(u._id)}</td>
                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center text-muted">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
}

// ---------- Reports Map (uses hooks) ----------

function AdminReportMap({ reports, isActive }) {
  return (
    <Card className="shadow-sm">
      <Card.Body>
        <Card.Title>All Reports Map</Card.Title>
        <p className="text-muted" style={{ fontSize: "0.9rem" }}>
          Markers show all report locations. Click a marker for details.
        </p>
        <ReportsLeafletMap
          reports={reports}
          defaultCenter={{ lat: 12.9716, lng: 77.5946 }}
          isActive={isActive}
        />
      </Card.Body>
    </Card>
  );
}


// ---------- Authority Mapping Manager (uses hooks) ----------

function AuthorityMappingManager({ mappings, reloadMappings, setError }) {
  const [form, setForm] = useState({
    category: "",
    authorityEmail: "",
  });
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    setCreating(true);
    try {
      await api.post("/api/admin/mappings", form);
      setForm({ category: "", authorityEmail: "" });
      await reloadMappings();
    } catch (err) {
      console.error("create mapping error:", err);
      setError(err.response?.data?.message || "Failed to create mapping");
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id) => {
    const sure = window.confirm("Delete this mapping?");
    if (!sure) return;
    setDeletingId(id);
    setError("");
    try {
      await api.delete(`/api/admin/mappings/${id}`);
      await reloadMappings();
    } catch (err) {
      console.error("delete mapping error:", err);
      setError(err.response?.data?.message || "Failed to delete mapping");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <Row className="g-3">
      <Col md={5}>
        <Card className="shadow-sm">
          <Card.Body>
            <Card.Title>Create Mapping</Card.Title>
            <Form onSubmit={handleCreate}>
              <Form.Group className="mb-2">
                <Form.Label>Category</Form.Label>
                <Form.Control
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  placeholder="e.g. Pothole"
                  required
                />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>Authority Email</Form.Label>
                <Form.Control
                  type="email"
                  name="authorityEmail"
                  value={form.authorityEmail}
                  onChange={handleChange}
                  placeholder="e.g. roads-dept@example.com"
                  required
                />
              </Form.Group>
              <Button type="submit" disabled={creating}>
                {creating ? "Saving..." : "Save Mapping"}
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </Col>
      <Col md={7}>
        <Card className="shadow-sm">
          <Card.Body>
            <Card.Title>Existing Mappings</Card.Title>
            <Table striped bordered hover responsive size="sm">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Authority Email</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {mappings.map((m) => (
                  <tr key={m._id}>
                    <td>{m.category}</td>
                    <td>{m.authorityEmail}</td>
                    <td>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleDelete(m._id)}
                        disabled={deletingId === m._id}
                      >
                        {deletingId === m._id ? "Deleting..." : "Delete"}
                      </Button>
                    </td>
                  </tr>
                ))}
                {mappings.length === 0 && (
                  <tr>
                    <td colSpan={3} className="text-center text-muted">
                      No mappings configured.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}

// ---------- MAIN ADMIN DASHBOARD COMPONENT ----------

export default function AdminDashboard() {
  const [reports, setReports] = useState([]);
  const [users, setUsers] = useState([]);
  const [mappings, setMappings] = useState([]);

  const [loadingReports, setLoadingReports] = useState(true);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingMappings, setLoadingMappings] = useState(true);

  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("reports");

  const fetchReports = async () => {
    setLoadingReports(true);
    try {
      const res = await api.get("/api/admin/reports");
      setReports(res.data || []);
    } catch (err) {
      console.error("fetchReports error:", err);
      setError(err.response?.data?.message || "Failed to load reports");
    } finally {
      setLoadingReports(false);
    }
  };

  const fetchUsers = async () => {
    setLoadingUsers(true);
    try {
      const res = await api.get("/api/admin/users");
      setUsers(res.data || []);
    } catch (err) {
      console.error("fetchUsers error:", err);
    } finally {
      setLoadingUsers(false);
    }
  };

  const fetchMappings = async () => {
    setLoadingMappings(true);
    try {
      const res = await api.get("/api/admin/mappings");
      setMappings(res.data || []);
    } catch (err) {
      console.error("fetchMappings error:", err);
    } finally {
      setLoadingMappings(false);
    }
  };

  useEffect(() => {
    fetchReports();
    fetchUsers();
    fetchMappings();
  }, []);

  return (
    <>
      <h2 className="mb-3">Admin Dashboard</h2>

      <StatsCards reports={reports} />

      <Tabs
        activeKey={activeTab}
        onSelect={(k) => setActiveTab(k)}
        className="mb-3"
      >
        <Tab eventKey="reports" title="Reports">
          <ReportsTable
            reports={reports}
            refresh={fetchReports}
            loading={loadingReports}
            setLoading={setLoadingReports}
            error={error}
            setError={setError}
          />
        </Tab>

        <Tab eventKey="users" title={`Users (${users.length})`}>
          {loadingUsers ? (
            <Spinner />
          ) : (
            <UsersTable users={users} reports={reports} />
          )}
        </Tab>

        <Tab eventKey="map" title="Map">
          <AdminReportMap
            reports={reports}
            isActive={activeTab === "map"} // 👈 pass active state
          />
        </Tab>

        <Tab eventKey="mappings" title="Authority Mapping">
          {loadingMappings ? (
            <Spinner />
          ) : (
            <AuthorityMappingManager
              mappings={mappings}
              reloadMappings={fetchMappings}
              setError={setError}
            />
          )}
        </Tab>
      </Tabs>
    </>
  );
}
