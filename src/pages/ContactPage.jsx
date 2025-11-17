import React from "react";
import { Card, Form, Button } from "react-bootstrap";

export default function ContactPage() {
  return (
    <Card className="p-4">
      <h2>Contact Us</h2>
      <p className="text-muted">Have a question or feedback? Let us know!</p>

      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Your Name</Form.Label>
          <Form.Control type="text" placeholder="Enter your name" />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Your Email</Form.Label>
          <Form.Control type="email" placeholder="Enter your email" />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Message</Form.Label>
          <Form.Control as="textarea" rows={4} placeholder="Enter your message" />
        </Form.Group>

        <Button variant="primary">Send Message</Button>
      </Form>
    </Card>
  );
}
