import { Link } from "react-router"

export default function CreateTaskPage() {
    return (
        <section>
            <form>
                <label>Название <input type="text" /></label>
                <label>Описание <input type="text" /></label>
                <label>Приоритет <select name="priority" id="priority">
                    <option value="0">-</option>
                    <option value="1">Низкий</option>
                    <option value="2">Средний</option>
                    <option value="3">Высокий</option>
                </select></label>
                <label>Срок выполнения <input type="text" /></label>
                <button>Создать задачу</button>
            </form>
            <Link to={'/'} className="link back">Вернуться</Link>
        </section>
    )
}