import { Carousel } from 'react-bootstrap';

const slides = [
  {
    image: '/banner1.jpg',
    title: 'DISCOVER YOUR MOVIE',
    desc: 'enjoy the latest movies and exciting cinema experiences',
  },
  {
    image: '/banner2.jpg',
    title: 'SPECIAL MOVIE TICKET',
    desc: 'get special offers when booking your favorite movie tickets',
  },
  {
    image: '/banner3.jpg',
    title: 'BOOK YOUR TICKETS NOW',
    desc: 'choose your favorite movie and book your tickets today',
  },
];

function Banner() {
  return (
    <Carousel interval={3000} >
      {slides.map((s, id) => (
        <Carousel.Item key={id}>
          <img
            src={s.image}
            alt={s.title}
            className="d-block w-100"
            style={{ height: '500px'}}
          />
          <Carousel.Caption className="bg-dark p-2">
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  )
}

export default Banner;
