import React from 'react';
import './App.css';

function App() {
    const [nameValue, setNameValue] = React.useState('');
    const [ageValue, setAgeValue] = React.useState('');
    const [messageValue, setMessageValue] = React.useState('');
    const [checkboxValue, setCheckboxValue] = React.useState(false);

    function handleSubmit(e) {
        e.preventDefault();
        console.log(nameValue);
        console.log(ageValue);
        console.log(messageValue);
        console.log(checkboxValue);
    }

    return (<>
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <h2>Gegevens</h2>
                <label htmlFor="name">Naam: </label><br/>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={nameValue}
                    onChange={(e) => setNameValue(e.target.value)}/><br/>
                <label htmlFor="age">Leeftijd: </label><br/>
                <input
                    type="number"
                    id="age"
                    name="age"
                    min={0}
                    max={100}
                    value={ageValue}
                    onChange={(e) => setAgeValue(e.target.value)}/>
            </div>
            <div className="form-group">
                <h2> Jouw review</h2>
                <label htmlFor="message">Opmerkingen: </label><br/>
                <textarea
                    id="message"
                    rows="5"
                    cols="40"
                    name="Message"
                    placeholder="Wat vond je van het recept?"
                    value={messageValue}
                    onChange={(e) => setMessageValue(e.target.value)}/><br/>
                <label htmlFor="newsletterCheckbox">
                    <input
                        type="checkbox"
                        id="newsletterCheckbox"
                        name="newsletterChecked"
                        checked={checkboxValue}
                        onChange={(e) => setCheckboxValue(e.target.checked)}/>Ik schrijf me in voor de nieuwsbrief
                </label><br/><br/>
                <input
                    type="submit"
                    value="Versturen"/>
            </div>
        </form>
    </>);
}

export default App;
