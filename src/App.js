import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import PlayerSearchForm from './PlayerSearchForm';

function App() {
  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col xs={12} md={6} className="text-center">
          <h1>BUCKETS_ai</h1>
        </Col>
      </Row>
      <Row className="mt-3 justify-content-center">
        <Col xs={12} md={6}>
          <PlayerSearchForm />
        </Col>
      </Row>
    </Container>
  );
}

export default App;
