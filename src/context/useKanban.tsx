import { useContext } from "react";
import { KanbanContext } from "./KanbanContext";
import type { KanbanContextType } from "./KanbanContext";

export const useKanban = (): KanbanContextType => {
    const context = useContext(KanbanContext);

    if (!context) {
        throw new Error("useKanban must be used within a KanbanProvider");
    }

    return context;
};
