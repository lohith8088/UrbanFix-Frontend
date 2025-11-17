import React from "react";
import { Badge } from "react-bootstrap";

export default function ReportDetail({ report }) {
  return (
    <>
      <h4>{report.title}</h4>
      <Badge className="mb-3">{report.status}</Badge>

      <p><strong>Category:</strong> {report.category}</p>
      <p>{report.description}</p>

      {report.photoURLs?.length > 0 && (
        <>
          <h5>Images</h5>
          <div className="d-flex flex-wrap gap-3">
            {report.photoURLs.map((url) => (
              <img key={url} src={url} style={{ width: "150px", borderRadius: "8px" }} />
            ))}
          </div>
        </>
      )}

      {report.videoURLs?.length > 0 && (
        <>
          <h5 className="mt-3">Videos</h5>
          {report.videoURLs.map((url) => (
            <video key={url} src={url} width="300" controls />
          ))}
        </>
      )}
    </>
  );
}
