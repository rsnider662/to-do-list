export type TaskStatus = 'in-process..' | 'done'

export type Task = {
    id: string
    title: string
    description: string
    status: TaskStatus
    priority: number
    dueDate: string
    isActive: boolean
}