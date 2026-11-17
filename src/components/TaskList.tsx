import type { Task } from '../types/task'
import { TaskCard } from './TaskCard'

type TaskListProps = {
    tasks: Task[]
}

export function TaskList({ tasks }: TaskListProps) {
    if (tasks.length === 0) {
        return <p>Задач еще нет</p>
    }

    return (
        <ul>
            {tasks.map(task => (
                <TaskCard key={task.id} task={task} />
            ))}
        </ul>
    )
}