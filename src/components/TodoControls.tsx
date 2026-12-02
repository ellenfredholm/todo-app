import type { Filter } from "../types/todo";

interface TodoControlsProps {
    filter: Filter;
    onFilterChange: (filter: Filter) => void;
    search: string;
    onSearchChange: (search: string) => void;
    doneFirst: boolean;
    onDoneFirstChange: (doneFirst: boolean) => void;
}

export const TodoControls = ({ filter, onFilterChange, search, onSearchChange, doneFirst, onDoneFirstChange, }: TodoControlsProps) => {
    return(
        <div className="todo-controls">
            <label htmlFor="search">Sök</label>
            <input type="search" id="search" value={search} onChange={(e) => onSearchChange(e.target.value)} />

            <div className="filter-buttons">
                <button type="button" aria-pressed={filter === "all"} onClick={() => onFilterChange("all")}>Alla</button>
                <button type="button" aria-pressed={filter === "done"} onClick={() => onFilterChange("done")}>Klart</button>
                <button type="button" aria-pressed={filter === "notDone"} onClick={() => onFilterChange("notDone")}>Ej klart</button>
            </div>

            <div className="toggle">
                <input className="toggle-input" id="done-first" type="checkbox" checked={doneFirst} onChange={(e) => onDoneFirstChange(e.target.checked)} />
                <label className="toggle-switch" htmlFor="done-first" aria-hidden="true"></label>
                <label htmlFor="done-first">Visa klara först</label>
            </div>

        </div>
    )
}