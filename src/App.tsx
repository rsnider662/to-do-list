import { Routes, Route } from 'react-router'
import { HomePage } from './pages/HomePage'
// import TasksPage from './pages/TasksPage'
import TaskPage from './pages/TaskPage'
import CreateTaskPage from './pages/CreateTaskPage'
import Layout from './components/Layout'
import { Link } from 'react-router'

export default function App() {
  return (
    <main>
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<HomePage />}></Route>
          {/* <Route path='/tasks' element={<TasksPage />}></Route> */}
          <Route path='/tasks/:id' element={<TaskPage />}></Route>
          <Route path='/create' element={<CreateTaskPage />}></Route>
          <Route path='*' element={<div>
              <h1>Страница не найдена</h1>
              <Link to={'/'} className='link back'>Вернуться на главную</Link>
            </div>}>
          </Route>
        </Route>
      </Routes>
    </main>
  )
}