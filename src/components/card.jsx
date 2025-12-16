import { useContext } from "react"
import CardContext from "./CardContext"

const card = ({ card }) => {
    const { deleteCard } = useContext(CardContext);

    return (
        < >
            
            <div className="card-cont" >
                <button className="del-button"> ✕ </button>
                <h4>{card.title}</h4>
                <p>{card.body}</p>
            </div>
        </>
    )

}
export default card;