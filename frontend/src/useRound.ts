import {useEffect, useState} from "react";
import {playRound, type PlayRoundResponse, startRound} from "./api.ts";
import {computeHmac} from "./verify.ts";


export function useRound(moves: string[]) {
    const [hmac, setHmac] = useState<string | null>(null);
    const [roundId, setRoundId] = useState<string | null>(null);
    const [roundResult, setRoundResult] = useState<PlayRoundResponse | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [playerPosition, setPlayerPosition] = useState <number | null>(null)
    const [computedHmac, setComputedHmac] = useState<string | null>(null)


    const play = async (position: number) => {
        if (!roundId) return;
        setError(null);
        try {
            const response = await playRound(roundId, position);
            setRoundResult(response);
            setPlayerPosition(position)
            setRoundId(null);
        } catch (exception) {
            setError("Couldn't play a round");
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
            setPlayerPosition(null);
            setComputedHmac(null);
        } catch (exception) {
            setError("Couldn't start a round");
        }
    };

    async function verify () {
        if (!roundResult) return;
        try {
            const computed = await computeHmac(roundResult.key, roundResult.computerChosenVar);
            setComputedHmac(computed);
        } catch (exception) {
            setError("Couldn't compute Hmac");
        }
    }

    useEffect(() => {
        newRound();
    }, [moves]);

    return {hmac, roundId, roundResult, error, playerPosition, computedHmac, play, newRound, verify};
}