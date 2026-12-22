import {useState} from "react";
import {generateName, isValid} from "./names.ts";
import {SortableItem} from "./SortableItem.tsx";
import {DragDropProvider} from "@dnd-kit/react";
import {move} from "@dnd-kit/helpers";

type SettingsViewProps = {
    moves: string[];
    onApply: (moves: string[]) => void;
};

export type DraftItem = { id: string, name: string };

export function SettingsView({moves, onApply}: SettingsViewProps) {
    const [draft, setDraft] = useState<DraftItem[]>(() =>
        moves.map(name => ({id: crypto.randomUUID(), name}))
    );
    const names = draft.map(d => d.name);

    function removeTwoElems() {
        if (draft.length > 3) {
            const newDraft = draft.slice(0, -2);
            setDraft(newDraft);
        }
    }

    function addTwoElems() {
        const firstName = generateName(names);
        let newDraft = draft.concat({id: crypto.randomUUID(), name: firstName});
        const secondName = generateName(newDraft.map(d => d.name));
        newDraft = newDraft.concat({id: crypto.randomUUID(), name: secondName});
        setDraft(newDraft);
    }

    function changeName(id: string, newName: string) {
        setDraft(draft.map((d) => d.id === id ? {...d, name: newName} : d))
    }

    return (
        <>
            <div className="d-flex flex-column gap-3">
                <div className="d-flex gap-2">
                <button className="btn btn-outline-secondary flex-fill" onClick={() => addTwoElems()}>Add two variants</button>
                <button className="btn btn-outline-secondary flex-fill" disabled={draft.length <= 3} onClick={() => removeTwoElems()}>Remove 
                    two variants</button>
                </div>
            
                <div className="d-flex flex-column gap-1">
                    <DragDropProvider onDragEnd={(event) => setDraft(items =>
                        move(items, event))}>
                        {draft.map((item, index) => (
                            <SortableItem key={item.id} item={item} index={index} onRename={changeName}/>
                        ))}</DragDropProvider>
                </div>

                <button disabled={!isValid(names)} className="btn btn-success"
                        onClick={() => onApply(names)}>Apply changes
                </button>
            </div>
        </>
    )
}