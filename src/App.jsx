import { useEffect, useState } from 'react'
import initialMovies from './data/movies'
import Header from './components/Header'
import Banner from './components/Banner'
import MovieList from './components/MovieList'
import MyTickets from './components/MyTickets'
import Footer from './components/Footer'

function App() {
  const [movies, setMovies] = useState(initialMovies)
  const [myTickets, setMyTickets] = useState([])

  const totalTickets = myTickets.reduce((sum, t) => sum + t.quantity, 0);
  const handleBuyTicket = (movieId) =>{
    const selected = movies.find((m) => m.id === movieId)
    if (!selected || selected.availableTickets <= 0) return

    setMovies((prev) =>
      prev.map((m) =>
        m.id === movieId
          ? {
              ...m,
              availableTickets: m.availableTickets - 1,
              soldTickets: m.soldTickets + 1,
            }
          : m
      )
    );

    setMyTickets((prev) => {
      const exists = prev.find((ticket) => ticket.id === movieId);
      if (exists) {
        return prev.map((ticket) =>
          ticket.id === movieId ? { ...ticket, quantity: ticket.quantity + 1} : ticket
        )
      }
      return [
        ...prev,
        { id: selected.id, name: selected.name, quantity: 1, price: selected.price },
      ]
    })
  }

  return (
    <>
      <Header totalTickets={totalTickets} />
      <Banner/>
      <MovieList movies={movies} onBuyTicket={handleBuyTicket}/>
      <MyTickets tickets={myTickets}/>
      <Footer/>
    </>
  )
}

export default App;
