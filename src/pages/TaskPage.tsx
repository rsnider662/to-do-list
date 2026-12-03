import { Link } from "react-router"

export default function TaskPage() {

    return (
        <section>
            <div className='task'>
                <h3>Название задачи</h3>
                <p>Описание</p>
                <p><b>Приоритет:</b> Высокий</p>
                <p><b>Срок:</b> 2026-12-03</p>
                <p><b>Статус:</b> Завершена</p>
            </div>
            <Link to={'/tasks'} className="link back">Вернуться</Link>
        </section>
    )
}