import {RowHistory, RowButtons, ApplicationBody, Metadata, Card} from "./widgets.jsx";
import {useState, useEffect} from 'react';

function App() {

    const [isMobile, setIsMobile] = useState(null);
    
    if (isMobile === null) {
        return <Metadata refSetState={setIsMobile} />;
    }
    
    if (isMobile == false) {
        return (
        <div className="app-desktop">
            <div className="test"><input type="search" name="" id="" /></div>
                    <RowHistory>
                       
                    </RowHistory>
                <RowButtons/>
            <ApplicationBody current_folder={"./"}/>
        </div>
        )
    }
    else if (isMobile == true) {
        return (
            <div className="app-mobile">
                <div className="placeholder"> TA CALOR ATÉ DE NOITE </div>
            </div>
        )
    }
}

export default App