import {useState} from 'react'
import {GameView} from "./GameView.tsx";
import {SettingsView} from "./SettingsView.tsx";

function App() {
    const [moves, setMoves] = useState(["Rock", "Paper", "Scissors"]);
    const [view, setView] = useState<"game" | "settings">("game");

    function handleApply(newMoves: string[]) {
        setMoves(newMoves);
        setView("game");
    }
    
    return (
        <div className="container" style={{ maxWidth: 640 }}>
            <h1 className = "py-2 text-center">Web Game Task</h1>
            <ul className="nav nav-tabs mb-4">
                <li className="nav-item ">
                    <button className={`nav-link ${view === "game" ? "active" : ""}`}
                            onClick={() => setView("game")}>Game</button>
                </li>
                <li className = "nav-item">
                <button className={`nav-link ${view === "settings" ? "active" : ""}`}
                        onClick={() => setView("settings")}>Settings</button>
                </li>
            </ul>
            {view === "game" && <GameView moves={moves} />}
            {view === "settings" && <SettingsView moves={moves} onApply={handleApply} />}
        </div>)
}

export default App
