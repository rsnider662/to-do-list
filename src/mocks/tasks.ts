import type { Task } from '../types/task'

export const mockTasks: Task[] = [
    {
        id: '1',
        title: 'Подготовить mock-данные',
        description: 'Понять, как заполнить массив задач для главной страницы',
        status: 'done',
        priority: 1,
        dueDate: '2026-11-17',
        isActive: true,
    },
    {
        id: '2',
        title: 'Верстка',
        description: 'Нужно сверстать главную страницу: header, карточку задач, список как-то через map...',
        status: 'in-process..',
        priority: 1,
        dueDate: '2026-11-17',
        isActive: false,
    },
]

export function getTasksMock(): Promise<Task[]> {
    return new Promise(resolve => {
        setTimeout(() => {resolve(mockTasks)}, 700)
    })
}