import {CardContext} from "./CardContext"
import { useContext } from "react"



const display = () => {
    const { cards, cardsPerPage, currentPage, setCurrentPage } = useContext(CardContext)
    const totalPages = Math.ceil(cards.length)



    return (

        <div>
           <button className="but" disabled={current === 1} onClick={()=> setCurrentPage(currentPage-1)} >Prev</button>
           {Array(totalPages).fill(0).map((index) => (
            <button key={i} onclick={setCurrentPage(i+1 )}>{index + 1}</button>
           ))}
           <button disabled={currentPage === totalPages} onClick={()=> setCurrentPage(currentPage+1)}>Next</button>
        </div>
    )
}

export default display;
