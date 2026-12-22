import {useRound} from "./useRound.ts";

type GameViewProps = { moves: string[] };

export function GameView({moves}: GameViewProps) {
    const {hmac, roundId, roundResult, error, play, newRound} = useRound(moves)

    return (
        <>
            <p>HMAC-SHA256: <code>{hmac}</code></p>
            <div className="d-flex gap-2 flex-wrap">
                {moves.map((move, index) => (
                    <button className="btn btn-primary" disabled={!roundId} key={move} onClick={() => {
                        play(index)
                    }}>
                        {move}
                    </button>
                ))}
            </div>
            {roundResult && <div>
                <p>Computer Move: {roundResult.computerChosenVar}</p>
                <p>Result: {roundResult.result}</p>
                <p>Key (hex): <code>{roundResult.key}</code></p>
                <button type="button" className="btn btn-primary" onClick={newRound}>Играть ещё</button>
            </div>}
            {error && <div className="alert alert-danger">{error}</div>}
        </>
    );
}