import { Link } from "react-router-dom";
import { Navbar as BSNavbar, Container, Nav } from "react-bootstrap";

function Navbar() {
  return (
    <BSNavbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <BSNavbar.Brand as={Link} to="/">Employee Dashboard</BSNavbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link as={Link} to="/">Home</Nav.Link>
          <Nav.Link as={Link} to="/employee-form">Employee Form</Nav.Link>
        </Nav>
      </Container>
    </BSNavbar>
  );
}

export default Navbar;
