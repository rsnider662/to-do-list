import { useState, useEffect } from 'react'
import { TaskList } from '../components/TaskList'
import { getTasksMock } from '../mocks/tasks'
import type { Task } from '../types/task'
import '../App.css'
import { useNavigate } from 'react-router'

export function HomePage() {
    const [tasks, setTasks] = useState<Task[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const navigate = useNavigate();

    useEffect(() => {
        getTasksMock().then(data => {
            setTasks(data)
            setIsLoading(false)
        })
    }, [])

    // useEffect(() => {
    //     document.title = `Задачи: ${tasks.length}`
    // }, [tasks.length])

    return (
        <div className='content'>
            <main>
                <div>
                    <h1>Ваш to-do list</h1>
                    <p>Здесь вы видите созданные вами задачи</p>

                    <button type='button' onClick={() => navigate("/create")}>Создать задачу</button>
                </div>

                <div>
                    <h2>Недавние задачи:</h2>
                    {isLoading ? <p>Загрузка..</p> : <TaskList tasks={tasks} />}
                </div>
            </main>
        </div>
    )
}