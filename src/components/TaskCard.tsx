import type { Task } from '../types/task'

type TaskCardProps = {
    task: Task
}

export function TaskCard({ task }: TaskCardProps) {
    return (
        <li>
            <p><b>{task.title}</b></p>
            <p>{task.description}</p>
            <p>Приоритет: {task.priority}</p>
            <p>Срок: {task.dueDate}</p>
            <p>Статус: {task.isActive ? 'Активна' : 'Завершена'}</p>
        </li>
    )
}