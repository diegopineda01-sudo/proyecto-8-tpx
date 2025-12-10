import TaskCard from "./TaskCard";
import "../Styles/BoardColumn.css";
import type { Task, Columns } from "../context/KanbanContext";

interface BoardColumnProps {
    title: string;
    tasks: Task[];
    columnKey: keyof Columns; // "todo" | "doing" | "done"
}

export default function BoardColumn({ title, tasks, columnKey }: BoardColumnProps) {
    return (
        <div className="board-column">
            <p className="title">{title}</p>

            {tasks.length > 0 ? (
                tasks.map((task) => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        column={columnKey}
                    />
                ))
            ) : (
                <p className="empty">No Tasks</p>
            )}
        </div>
    );
}