import {useRound} from "./useRound.ts";

type GameViewProps = { moves: string[] };

const outcomes = {
    Win: {text: "You win!", color: "success"},
    Lose: {text: "You lose!", color: "danger"},
    Draw: {text: "Draw", color: "secondary"},
};

export function GameView({moves}: GameViewProps) {
    const {hmac, roundId, roundResult, error, playerPosition, computedHmac, play, newRound, verify} = useRound(moves)
    
    const outcome = roundResult ? outcomes[roundResult.result] : null;
    
    return (
        <>
            <p>HMAC-SHA256: <code>{hmac}</code></p>
            <div className="d-flex gap-1 flex-wrap">
                {moves.map((move, index) => (
                    <button className="btn btn-outline-secondary flex-fill" disabled={!roundId} key={move}
                            onClick={() => {
                                play(index)
                            }}>
                        {move}
                    </button>
                ))}
            </div>
            {roundResult && outcome && playerPosition !== null && <div className="card mt-2">
                <div className={`card-header text-bg-${outcome.color}`}>{outcome.text}</div>
                <div className="card-body">
                    <p>Your Choice: {moves[playerPosition]}</p>
                    <p>Computer Choice: {roundResult.computerChosenVar}</p>
                    <p>Key (hex): <code>{roundResult.key}</code></p>
                    <button className="btn btn-outline-primary btn-sm" onClick={verify}>Verify</button>
                    {computedHmac !== null && (
                        <div>
                            <p>Shown before: {hmac}</p>
                            <p>Computed after played round: {computedHmac}</p>
                            {computedHmac === hmac
                                ? <span className="badge bg-success">HMAC matches</span>
                                : <span className="badge bg-danger">HMAC mismatch</span>}
                        </div>
                    )}
                </div>
            </div>}
            {roundResult && <div className="mt-2 d-flex">
                <button type="button" className="btn btn-success flex-fill" onClick={newRound}>Play again</button>
            </div>}

            {error && <div className="alert alert-danger">{error}</div>}
        </>
    );
}