import React, { useEffect, useState } from "react";
import { Card, Spinner } from "react-bootstrap";
import api from "../../api";
import { useAuth } from "../../context/AuthContext";
import ReportsLeafletMap from "../../components/ReportsLeafletMap";

export default function ReportMap({ isActive }) {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const load = async () => {
    try {
      // previously: /api/report/user/${user.id}
      const res = await api.get("/api/report/all");
      setReports(res.data || []);
    } catch (err) {
      console.error("load reports for map error:", err);
    } finally {
      setLoading(false);
    }
  };
  load();
}, []); // no need for user.id here


  if (loading) return <Spinner />;

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <Card.Title>My Reports Map</Card.Title>
        <p className="text-muted" style={{ fontSize: "0.9rem" }}>
          Markers show your reported issues. Click a marker for details.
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
