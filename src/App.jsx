import { useContext } from 'react'
import './App.css'
import CardContext from './components/CardContext'
import Card from "./components/card"
import Display from "./components/display"

function App() {
  const { cards, cardsPerPage, currentPage, loading } = useContext(CardContext)
  const startIdx = (currentPage - 1) * cardsPerPage;
  const visibleCards = cards.slice(startIdx, startIdx + cardsPerPage)

  if (loading)
    return <h2> Loading...</h2>

  return (
    <>
      <div>
       
        <div className='card-container'>
          <h1> Cards</h1>
          <div className='card-wrap'>
            {visibleCards.map(card => (
              <Card className="card" key={card.id} card={card} />
            ))}
          </div>
        </div>

      </div>
             <Display/>
    </>
  )
}

export default App;
