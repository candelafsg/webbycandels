
import './cards.css'

export const CardsPortoflio = ({name, description}) => {

    return ( 
        <>
        
        <div className="card">

            <h3 className="cardName">{name}</h3>
            <h6 className="cardDescription">{description}</h6>

        </div>
        
        </>
     );
}