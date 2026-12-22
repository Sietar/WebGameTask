const nouns = ["Alligator", "Owl", "Dog", "Cat", "Boar", "Bear", "Shark",
    "Deer", "Fox", "Mink", "Oryx", "Pangolin"];
const adjectives = ["Adorable", "Ancient", "Brave", "Creative", "Friendly", "Famous", "Gentle", "Honest", "Intelligent",
    "Invisible", "Modern", "Motivated"]

export function generateName(moves: string[]) {

    let result: string = "";
    let count: number = 0;

    do {
        const nounIndex = Math.floor(Math.random() * nouns.length);
        const adjectiveIndex = Math.floor(Math.random() * adjectives.length);

        result = adjectives[adjectiveIndex] + " " + nouns[nounIndex];
        count++;
        if (count > 50) {
            return result + ` ${Math.floor(Math.random() * 100)}`;
        }
    } while (moves.includes(result))

    return result;
}

export function isValid(list: string[]) {
    const noEmpty = list.every(m => m.trim() !== "")
    const allUnique =  new Set(list).size === list.length;
    return noEmpty && allUnique;
}