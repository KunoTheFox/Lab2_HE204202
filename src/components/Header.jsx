import { Container, Nav, Navbar } from 'react-bootstrap';
import { FaFilm } from 'react-icons/fa'

function Header({ totalTickets }) {
  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand>
          <FaFilm /> Hoang Duc Binh CINEMA
        </Navbar.Brand>
        <Navbar.Toggle/>
        <Navbar.Collapse>
          <Nav>
            <Nav.Link href="#">Home</Nav.Link>
            <Nav.Link href="#movies">Movies</Nav.Link>
            <Nav.Link href="#movies">Now Showing</Nav.Link>
            <Nav.Link href="#my-tickets">My Tickets({totalTickets})</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
