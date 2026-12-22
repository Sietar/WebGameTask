import {useSortable} from "@dnd-kit/react/sortable";
import type {DraftItem} from "./SettingsView.tsx";

type SortableItemProps = {
    item: DraftItem;
    index: number;
    onRename: (id: string, newName: string) => void;
}

export function SortableItem({item, index, onRename}: SortableItemProps) {

    const {ref, handleRef} = useSortable({id: item.id, index});

    return (
        <div ref={ref} className="input-group">
            <span ref={handleRef} className="input-group-text"
                  style={{cursor: "grab"}}>⠿</span>
            <input className="form-control" value={item.name}
                   onChange={e => onRename(item.id, e.target.value)}/>
        </div>
    );
}