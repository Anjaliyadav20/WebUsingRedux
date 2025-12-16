import { useEffect, useState } from "react";
import { createContext} from "react"

const CardContext = createContext(null);
const CardProvider = ({children}) => {
    const [cards, setCards] = useState([]);
    const [currentPage , setCurrentPage] = useState(1);
    const [loading,setloading] = useState(true);
    const cardsPerPage = 6
    useEffect(()=>{
            fetch("https://jsonplaceholder.typicode.com/posts")
            .then((res)=> res.json())
            .then((data)=>{ 
                setCards(data)
                setloading(false)
                console.log(data);
            });
    },[])

    const deleteCard = (id) => {
        setCards(prev => prev.filter(card => card.id !== id));
    }

    return (
        <div>
        <CardContext.Provider value={{cards,currentPage,setCurrentPage,cardsPerPage, loading,deleteCard}} >
            {children}
        </CardContext.Provider>
 
        </div>
        
    )
}
export {CardProvider}
export default CardContext;


