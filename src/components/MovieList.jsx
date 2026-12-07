import { Col, Container, Row } from 'react-bootstrap';
import MovieCard from './MovieCard';

function MovieList({ movies, onBuyTicket }) {
  return (
    <Container id="movies" >
      <h2 className="m-4">Now Showing</h2>
      <Row>
        {movies.map((movie) => (
          <Col key={movie.id} md={4} sm={6} >
            <MovieCard movie={movie} onBuyTicket={onBuyTicket} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default MovieList;
