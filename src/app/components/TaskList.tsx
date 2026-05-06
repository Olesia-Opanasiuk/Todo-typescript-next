"use client";

import { useEffect, useRef, useState } from "react";
import TaskItem from "./TaskItem";
import { Task } from "../types/task";
import styles from "./taskList.module.css";


interface TaskListProps {
    tasks?: Task[];
}

const STORAGE_KEY = "tasks";

export default function TaskList({ tasks }: TaskListProps) {
    const [taskList, setTaskList] = useState<Task[]>(tasks ?? []);
    const inputRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
        if (!tasks) {
            const stored = localStorage.getItem(STORAGE_KEY);

            if (stored) {
                setTaskList(JSON.parse(stored) as Task[]);
            }
            // else {
            //     const initialTasks: Task[] = [
            //         { id: 1, text: "Buy milk", completed: false },
            //         { id: 2, text: "Clean my room", completed: false },
            //     ];

            //     localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTasks));
            //     setTaskList(initialTasks);
            // }
        }
    }, [tasks]);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(taskList));
    }, [taskList]);

    const handleAddTask = () => {
        const value = inputRef.current?.value ?? "";
        if (!value.trim()) return;

        setTaskList((prev) => [
            ...prev,
            { id: Date.now(), text: value, completed: false },
        ]);

        if (inputRef.current) inputRef.current.value = "";
    };

    return (
        <div className={styles.wrapper}>
            <h1>Task List</h1>

            <div className={styles.addTask}>
                <input
                    ref={inputRef}
                    className={styles.input}
                    placeholder="Enter a new task"
                />
                <button
                    onClick={handleAddTask}
                    className={styles.addButton}
                >
                    Add</button>
            </div>

            {taskList.length === 0 ? (
                <p>No tasks to display</p>
            ) : (
                <ul className={styles.list}>
                    {taskList.map((task) => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onRemove={(id) =>
                                setTaskList((prev) => prev.filter((t) => t.id !== id))
                            }
                            onToggle={(id) =>
                                setTaskList((prev) =>
                                    prev.map((t) =>
                                        t.id === id ? { ...t, completed: !t.completed } : t
                                    )
                                )
                            }
                        />
                    ))}
                </ul>
            )}
        </div>
    );
}
