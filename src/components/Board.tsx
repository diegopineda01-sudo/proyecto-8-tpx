import { useKanban } from "../context/useKanban";
import BoardColumn from "./BoardColumn";
import NewTaskForm from "./NewTaskForm";
import type { Task } from "../context/KanbanContext";
import "../Styles/Board.css";

interface BoardProps {
    filterTerm: string;
}

export default function Board({ filterTerm }: BoardProps) {
    const { columns } = useKanban();

    const normalized = filterTerm.toLowerCase();

    const filterTasks = (tasks: Task[]): Task[] =>
        tasks.filter((task) =>
            task.title.toLowerCase().includes(normalized)
        );

    return (
        <div className="board-container">
            <div className="board">
                <BoardColumn
                    title="Todo"
                    tasks={filterTasks(columns.todo)}
                    columnKey="todo"
                />

                <BoardColumn
                    title="Doing"
                    tasks={filterTasks(columns.doing)}
                    columnKey="doing"
                />

                <BoardColumn
                    title="Done"
                    tasks={filterTasks(columns.done)}
                    columnKey="done"
                />
            </div>

            <div className="request">
                <p>Add Task</p>
                <NewTaskForm />
            </div>
        </div>
    );
}
