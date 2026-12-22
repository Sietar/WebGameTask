import {useState} from "react";
import {generateName, isValid} from "./names.ts";

type SettingsViewProps = {
    moves: string[];
    onApply: (moves: string[]) => void;
};

export function SettingsView({moves, onApply}: SettingsViewProps) {
    const [draft, setDraft] = useState(moves);

    function removeTwoElems() {
        if (draft.length > 3) {
            const newDraft = draft.slice(0, -2);
            setDraft(newDraft);
        }
    }

    function addTwoElems() {
        const firstName = generateName(draft);
        let newDraft = draft.concat(firstName);
        const secondName = generateName(newDraft);
        newDraft = newDraft.concat(secondName);
        setDraft(newDraft);
    }

    function changeName(newName: string, index: number) {
        setDraft(draft.map((m, i) => i === index ? newName : m))
    }

    return (
        <>
            <div className="d-flex gap-2">
            <button className="btn btn-primary" onClick={() => addTwoElems()}>Add two variants</button>
            <button className="btn btn-primary" disabled={draft.length <= 3} onClick={() => removeTwoElems()}>Remove two
                variants
            </button>
            </div>
            <div className="d-flex flex-column gap-2">
            {draft.map((move, index) => (
                <input key={index} className="form-control" value={move}
                       onChange={e => changeName(e.target.value, index)} />
            ))}
            </div>
            <button disabled={!isValid(draft)} className="btn btn-primary" onClick={() => onApply(draft)}>Apply changes</button>
        </>
    )
}