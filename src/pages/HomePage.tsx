import { useState, useEffect } from 'react'
import { Header } from '../components/Header'
import { TaskList } from '../components/TaskList'
import { getTasksMock } from '../mocks/tasks'
import type { Task } from '../types/task'

export function HomePage() {
    const [tasks, setTasks] = useState<Task[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        getTasksMock().then(data => {
            setTasks(data)
            setIsLoading(false)
        })
    }, [])

    useEffect(() => {
        document.title = `Задачи: ${tasks.length}`
    }, [tasks.length])

    return (
        <div>
            <Header />
            <main>
                <h1></h1>
                <p></p>

                <button type='button'>Создать задачу</button>

                {isLoading ? <p>Загрузка..</p> : <TaskList tasks={tasks} />}
            </main>
        </div>
    )
}