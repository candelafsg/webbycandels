import './home.css'
import { Button } from '../../components/Button/Button';
import {MoveRight} from 'lucide-react'
const Home = () => {
    return ( 
        <>

        <main className="mainHome">

            <h1 className="homeTitle">WEBBYCANDELS</h1>

            <div className="homeButton">
                <Button
                icon
                
                iconElement=
                {<span><MoveRight /></span>}
                ></Button>
            </div>

            
        </main>
        </>
    );
}
 
export default Home;