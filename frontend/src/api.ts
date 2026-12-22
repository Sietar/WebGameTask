export type StartRoundResponse = { roundId: string; hmac: string };
export type PlayRoundResponse = {
    computerChosenVar: string;
    key: string;
    result: "Win" | "Lose" | "Draw";
};

export async function startRound(moves: string[]): Promise<StartRoundResponse> {
    const response = await fetch("/api/rounds", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({possibleVariants: moves}),
    });
    if (!response.ok) {
        throw new Error(`Start round failed: ${response.status}`);
    }
    return response.json();
}

export async function playRound(roundId: string, playerPosition: number): Promise<PlayRoundResponse> {
    const response = await fetch(`/api/rounds/${roundId}/play`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({PlayerPosition: playerPosition}),
    });
    if (!response.ok) {
        throw new Error(`Play round failed: ${response.status}`);
    }
    return response.json();
}