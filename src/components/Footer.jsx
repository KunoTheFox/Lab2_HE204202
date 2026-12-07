import { Container } from 'react-bootstrap'

function Footer() {
  return (
    <footer className="bg-dark text-light py-3 mt-5 text-center">
      <Container>
        <div className="d-flex justify-content-center gap-2">
          <span><strong>CINEMA TICKET</strong></span>
          <span>|</span>
          <span>Hoang Duc Binh</span>
          <span>|</span>
          <span>ID: HE204202</span>
          <span>|</span>
          <span>Class: SE</span>
          <span>|</span>
          <span>Email: abc@gmail.com</span>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
