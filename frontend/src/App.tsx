import {useState} from 'react'
import './App.css'
import {GameView} from "./GameView.tsx";
function App() {
    const [moves, setMoves] = useState(["Rock", "Paper", "Scissors"]);
    return <GameView moves={moves} />;
}

export default App
