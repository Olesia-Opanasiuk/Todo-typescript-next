import { TaskItemProps } from "../types/task";
import styles from "./taskItem.module.css";


export default function TaskItem({
    task,
    onRemove,
    onToggle,
}: TaskItemProps) {

    return (
        <li className={styles.item}>
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggle(task.id)}
            />
            <span
                style={{
                    textDecoration: task.completed ? "line-through" : "none",
                }}
            >
                {task.text}
            </span>
            <button
                onClick={() => onRemove(task.id)}
                className={styles.deleteButton}
            >Remove</button>
        </li>
    );
}
