import {RowHistory, RowButtons, ApplicationBody, Metadata, Card} from "./widgets.jsx";
import {useState, useEffect} from 'react';

function App() {

    const [isMobile, setIsMobile] = useState(null);

    const fetchData = async () => {
        const response = await fetch('/api/list-disks');
        const json_response = await response.json();

        for (let i = 0; i < json_response.length; i++) {
            console.log(json_response[i])
        }
    }

    
    if (isMobile === null) {
        return <Metadata refSetState={setIsMobile} />;
    }
    
    if (isMobile == false) {
        return (
        <div className="app-desktop">
            <div className="test"><button onClick={fetchData}>press me to fetch data</button></div>
                    <RowHistory>
                        <Card/>
                        <Card/>
                        <Card/>
                        <Card/>
                        <Card/>
                        <Card/>
                        <Card/>
                        <Card/>
                    </RowHistory>
                <RowButtons/>
            <ApplicationBody/>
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