import { useState, useEffect } from "react";
import { getTasksMock } from "../mocks/tasks";
import type { Task } from "../types/task";
import { TaskList } from "../components/TaskList"
import { Link } from "react-router";

export default function TasksPage() {
    const [tasks, setTasks] = useState<Task[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        getTasksMock().then(data => {
            setTasks(data)
            setIsLoading(false)
        })
    }, [])
    return (
        <section>
            <h1>Мои задачи</h1>
            {isLoading ? <p>Загрузка..</p> : <Link to={'/tasks/:id'} className="link"><TaskList tasks={tasks} /></Link>}
            <Link to={'/'}className="link back">Вернуться</Link>
        </section>
    )
}