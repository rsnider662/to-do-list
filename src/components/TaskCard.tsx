import type { Task } from '../types/task'

type TaskCardProps = {
    task: Task
}

export function TaskCard({ task }: TaskCardProps) {
    return (
        <div className='task'>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p><b>Приоритет:</b> {task.priority}</p>
            <p><b>Срок:</b> {task.dueDate}</p>
            <p><b>Статус:</b> {task.isActive ? 'Активна' : 'Завершена'}</p>
        </div>
    )
}