import React from 'react';
import './App.css';

function App() {
    return (
        <>
            <form>
                <div className="form-group">
                    <h2>Gegevens</h2>
                    <label htmlFor="name">Naam: </label><br/>
                    <input type="text" id="name" name="name"/><br/>
                    <label htmlFor="age">Leeftijd: </label><br/>
                    <input type="number" id="age" name="age" defaultValue={0} min={0} max={100}/>
                </div>
                <div className="form-group">
                    <h2> Jouw review</h2>
                    <label htmlFor="message">Opmerkingen: </label><br/>
                    <textarea id="message" name="message" placeholder="Wat vond je van het recept?" /><br/>
                    <label htmlFor="newsletterCheckbox">
                        <input type="checkbox" id="newsletterCheckbox" value="newsletterChecked"/> Ik schrijf me in voor
                        de
                        nieuwsbrief
                    </label><br/><br/>
                    <input type="submit" value="Versturen"/>
                </div>
            </form>
        </>
    );
}

export default App;
