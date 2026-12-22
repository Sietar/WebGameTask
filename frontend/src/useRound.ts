import {useEffect, useState} from "react";
import {playRound, type PlayRoundResponse, startRound} from "./api.ts";


export function useRound(moves: string[]) {
    const [hmac, setHmac] = useState<string | null>(null);
    const [roundId, setRoundId] = useState<string | null>(null);
    const [roundResult, setRoundResult] = useState<PlayRoundResponse | null>(null)
    const [error, setError] = useState<string | null>(null)


    const play = async (position: number) => {
        if (!roundId) return;
        setError(null);
        try {
            const response = await playRound(roundId, position);
            setRoundResult(response);
            setRoundId(null);
        } catch (exception) {
            setError("Не удалось сделать ход");
        }
    };
    const newRound = async () => {
        setError(null);
        setRoundId(null)
        try {
            const round = await startRound(moves);
            setRoundId(round.roundId);
            setHmac(round.hmac);
            setRoundResult(null);
        } catch (exception) {
            setError("Не удалось начать новый раунд.");
        }
    };

    useEffect(() => {
        newRound();
    }, [moves]);

    return {hmac, roundId, roundResult, error, play, newRound};
}