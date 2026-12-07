import { Badge, Button, Card } from 'react-bootstrap';

function MovieCard({ movie, onBuyTicket }) {
  const isOutOfStock = movie.availableTickets === 0;

  return (
    <Card className="h-100">
      <Card.Img
        variant="top"
        src={movie.image}
        alt={movie.name}
        style={{ height: '250px'}}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{movie.name}</Card.Title>
        <Card.Text bg={isOutOfStock ? 'danger' : 'success'}>
            {isOutOfStock ? 'OUT OF STOCK' : 'AVAILABLE'}
        </Card.Text>
        <Card.Text >{movie.genre}</Card.Text>
        <Card.Text className="fw-bold mb-1">
          {movie.price.toLocaleString()} VND
        </Card.Text>
        <Card.Text className="small mb-3">
          Available: {movie.availableTickets} | Sold: {movie.soldTickets}
        </Card.Text>
        <Button
          variant="primary"
          disabled={isOutOfStock}
          onClick={() => onBuyTicket(movie.id)}
        >
          Buy ticket
        </Button>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;
