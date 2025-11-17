import React, { useState } from "react";
import { Tabs, Tab } from "react-bootstrap";

import ReportList from "./ReportList";
import ReportCreateUpload from "./ReportCreateUpload";
import ReportMap from "./ReportMap";

export default function CitizenDashboard() {
  const [active, setActive] = useState("list");

  return (
    <>
      <h2 className="mb-4">Citizen Dashboard</h2>

      <Tabs activeKey={active} onSelect={(k) => setActive(k)} className="mb-3">
        <Tab eventKey="list" title="My Reports">
          <ReportList />
        </Tab>
        <Tab eventKey="create" title="Report an Issue">
          <ReportCreateUpload />
        </Tab>
        <Tab eventKey="map" title="Map View">
          <ReportMap />
        </Tab>
      </Tabs>
    </>
  );
}
