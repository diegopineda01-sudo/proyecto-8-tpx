import { useState } from "react";
import { useKanban } from "../context/useKanban";

import "../Styles/TaskCard.css";

export default function AddTask() {
    const [title, setTitle] = useState<string>("");
    const { addTask } = useKanban();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!title.trim()) return;

        addTask(title);
        setTitle("");
    };

    return (
        <form onSubmit={handleSubmit} className="AddTask">
            <input
                value={title}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setTitle(e.target.value)
                }
                placeholder="New Task"
            />
            <button type="submit">Add</button>
        </form>
    );
}
