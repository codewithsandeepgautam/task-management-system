import { useState } from "react"
import { z } from "zod"
import toast from "react-hot-toast"
import { createTask } from "../api/taskApi"

const schema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().optional(),
    priority: z.enum(["low", "medium", "high"])
})

export default function TaskForm({ refresh }: any) {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [form, setForm] = useState({
        title: "",
        description: "",
        priority: "medium"
    })
    const handleSubmit = async (e: any) => {
        e.preventDefault()
        const result = schema.safeParse(form)
        if (!result.success) {
            setError(result.error.issues[0].message)
            return
        }
        setError("")
        setLoading(true)
        try {
            await createTask(form)
            toast.success("Task created")
            setForm({
                title: "",
                description: "",
                priority: "medium"
            })
            refresh()
        } catch {
            toast.error("Failed to create task")
        }
        setLoading(false)
    }
    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <h2>Create Task</h2>
            {error && <p className="error">{error}</p>}
            <input
                placeholder="Task title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <textarea
                placeholder="Description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
            >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>
            <button disabled={loading}>
                {loading ? "Creating..." : "Add Task"}
            </button>
        </form>
    )

}