import React, { Component } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

class PersonList extends Component {
  state = {
    persons: [],
    loading: false,
    error: null,
  };

  componentDidMount() {
    this.fetchUsers();
  }

  fetchUsers = () => {
    this.setState({ loading: true, error: null });

    axios
      .get('https://randomuser.me/api/?results=10')
      .then((res) => {
        const persons = res.data.results;
        this.setState({ persons, loading: false });
      })
      .catch(() => {
        this.setState({ error: "Failed to fetch data.", loading: false });
      });
  };

  render() {
    const { persons, loading, error } = this.state;

    return (
      <Container className="py-4">
        <h2 className="mb-3 text-center">User List</h2>

        <div className="d-flex justify-content-center gap-2 mb-3">
          <Button onClick={this.fetchUsers}>Reload</Button>
        </div>

        {/* Loading */}
        {loading && <p className="text-center">Loading...</p>}

        {/* Error */}
        {error && <p className="text-danger text-center">{error}</p>}

        <Row>
          {persons.map((p, idx) => (
            <Col md={6} className="mb-3" key={idx}>
              <Card>
                <Card.Body className="d-flex">
                  <img
                    src={p.picture.large}
                    alt={p.name.first}
                    width={96}
                    height={96}
                    style={{ borderRadius: '50%', marginRight: 16, objectFit: 'cover' }}
                  />
                  <div>
                    <Card.Title>
                      {p.name.title} {p.name.first} {p.name.last}
                    </Card.Title>
                    <Card.Text>
                      <strong>Gender:</strong> {p.gender.toUpperCase()}
                    </Card.Text>
                    <Card.Text>
                      <strong>Email:</strong> {p.email}
                    </Card.Text>
                    <Card.Text>
                      <strong>Phone:</strong> {p.phone}
                    </Card.Text>
                    <Button
                      variant="primary"
                      onClick={() =>
                        alert(
                          `Name: ${p.name.first} ${p.name.last}\nDOB: ${new Date(
                            p.dob.date
                          ).toLocaleString()}`
                        )
                      }
                    >
                      Details
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    );
  }
}

export default PersonList;
