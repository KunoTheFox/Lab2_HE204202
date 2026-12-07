import { Container, Table } from 'react-bootstrap';
import { FaTicketAlt } from 'react-icons/fa';

function MyTickets({ tickets }) {
  const grandTotal = tickets.reduce((sum, t) => sum + t.quantity * t.price, 0);

  return (
    <Container id="my-tickets" className="my-3">
      <h2 className="mb-3">
        <FaTicketAlt/> My Tickets
      </h2>
      {tickets.length === 0 ? (
        <p>No tickets purchased yet.</p>
      ) : (
        <Table bordered responsive>
          <thead>
            <tr>
              <th>Movie Name</th>
              <th>Quantity</th>
              <th>Ticket Price</th>
              <th>Total Price</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => (
              <tr key={t.id}>
                <td>{t.name}</td>
                <td>{t.quantity}</td>
                <td>{t.price.toLocaleString()} VND</td>
                <td>{(t.quantity * t.price).toLocaleString()} VND</td>
              </tr>
            ))}
            <tr className="fw-bold">
              <td colSpan={3}>
                Grand Total
              </td>
              <td>{grandTotal.toLocaleString()} VND</td>
            </tr>
          </tbody>
        </Table>
      )}
    </Container>
  )
}

export default MyTickets;
