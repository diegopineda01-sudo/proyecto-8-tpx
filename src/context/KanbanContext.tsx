import { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

export interface Task {
  id: number;
  title: string;
}

export interface Columns {
  todo: Task[];
  doing: Task[];
  done: Task[];
}

export interface KanbanContextType {
  columns: Columns;
  addTask: (title: string) => Promise<void>;
  moveTask: (taskId: number, toColumn: keyof Columns) => Promise<void>;
  updateTask: (taskId: number, newTitle: string) => Promise<void>;
}

export const KanbanContext = createContext<KanbanContextType | undefined>(
  undefined
);

interface ProviderProps {
  children: ReactNode;
}

export function KanbanProvider({ children }: ProviderProps) {
  const [columns, setColumns] = useState<Columns>({
    todo: [],
    doing: [],
    done: [],
  });

  const [isLoaded, setIsLoaded] = useState(false);

  // 🔹 Cargar datos desde backend
  useEffect(() => {
    const loadData = async () => {
      const saved = localStorage.getItem("KanbanData");

      if (saved) {
        setColumns(JSON.parse(saved));
        setIsLoaded(true);
        return;
      }

      try {
        const res = await fetch("http://localhost:3000/tasks");
        const data = await res.json(); // { todos: [...] }

        const mapped: Columns = { todo: [], doing: [], done: [] };

        data.todos.forEach((t: any) => {
          const task: Task = { id: t.id, title: t.title };
          if (t.completed) mapped.done.push(task);
          else mapped.todo.push(task);
        });

        setColumns(mapped);
      } catch (err) {
        console.error("Error cargando tareas del backend:", err);
      } finally {
        setIsLoaded(true);
      }
    };

    loadData();
  }, []);

  // 🔹 Guardar cambios en localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("KanbanData", JSON.stringify(columns));
    }
  }, [columns, isLoaded]);

  // 🔹 Crear tarea en backend
  const addTask = async (title: string) => {
    try {
      const res = await fetch("http://localhost:3000/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });

      const newTask = await res.json();

      setColumns((prev) => ({
        ...prev,
        todo: [...prev.todo, { id: newTask.id, title: newTask.title }],
      }));
    } catch (err) {
      console.error("Error creando tarea:", err);
    }
  };

  // 🔹 Mover tarea (actualiza estado en el backend)
  const moveTask = async (taskId: number, toColumn: keyof Columns) => {
    try {
      await fetch(`http://localhost:3000/tasks/${taskId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          completed: toColumn === "done",
        }),
      });

      setColumns((prev) => {
        let foundTask: Task | undefined;

        const updated: Columns = {
          todo: [...prev.todo],
          doing: [...prev.doing],
          done: [...prev.done],
        };

        // Sacar tarea de cualquier columna
        (Object.keys(updated) as (keyof Columns)[]).forEach((column) => {
          updated[column] = updated[column].filter((t) => {
            if (t.id === taskId) {
              foundTask = t;
              return false;
            }
            return true;
          });
        });

        if (foundTask) {
          updated[toColumn].push(foundTask);
        }

        return updated;
      });
    } catch (err) {
      console.error("Error moviendo tarea:", err);
    }
  };

  const updateTask = async (taskId: number, newTitle: string) => {
    try {
      await fetch(`http://localhost:3000/tasks/${taskId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle }),
      });

      setColumns((prev) => {
        const updated: Columns = {
          todo: [...prev.todo],
          doing: [...prev.doing],
          done: [...prev.done],
        };

        (Object.keys(updated) as (keyof Columns)[]).forEach((column) => {
          updated[column] = updated[column].map((t) =>
            t.id === taskId ? { ...t, title: newTitle } : t
          );
        });

        return updated;
      });
    } catch (err) {
      console.error("Error actualizando tarea:", err);
    }
  };

  return (
    <KanbanContext.Provider
      value={{ columns, addTask, moveTask, updateTask }}
    >
      {children}
    </KanbanContext.Provider>
  );
}