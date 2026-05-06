export interface Task {
    id: number;
    text: string;
    completed: boolean;
}

export interface TaskListProps {
    tasks?: Task[];
}

export interface TaskItemProps {
    task: Task;
    onRemove: (id: number) => void;
    onToggle: (id: number) => void;
}
