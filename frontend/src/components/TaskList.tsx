import { useEffect, useState } from "react";
import { getTasks, updateStatus, deleteTask } from "../api/taskApi";
import toast from "react-hot-toast";

export default function TaskList({ refresh }: any) {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [status, setStatus] = useState("");
    const [search, setSearch] = useState("");
    const [searchInput, setSearchInput] = useState("");

    const fetchTasks = async () => {
        setLoading(true);
        try {
            const res = await getTasks({
                page,
                limit: 5,
                status,
                search,
            });
            setTasks(res.data.tasks);
            setTotalPages(res.data.totalPages);
        } catch {
            toast.error("Failed to fetch tasks");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const handler = setTimeout(() => {
            setSearch(searchInput);
            setPage(1);
        }, 500);

        return () => clearTimeout(handler);
    }, [searchInput]);

    useEffect(() => {
        fetchTasks();
    }, [page, status, search, refresh]);

    const handleStatusUpdate = async (id: string, newStatus: string) => {
        try {
            await updateStatus(id, newStatus);
            toast.success("Status updated");
            fetchTasks();
        } catch {
            toast.error("Failed to update status");
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await deleteTask(id);
            toast.success("Task deleted");
            fetchTasks();
        } catch {
            toast.error("Failed to delete task");
        }
    };

    const handleStatusFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setStatus(e.target.value);
        setPage(1);
    };

    if (loading) {
        return <p className="loader">Loading tasks...</p>;
    }

    return (
        <div>
            <div className="toolbar">
                <input
                    placeholder="Search task..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                />
                <select value={status} onChange={handleStatusFilterChange}>
                    <option value="">All</option>
                    <option value="todo">Todo</option>
                    <option value="in-progress">In Progress</option>
                    <option value="done">Done</option>
                </select>
            </div>

            <div className="task-grid">
                {tasks.map((task: any) => (
                    <div className="task-card" key={task._id}>
                        <div className="card-top">
                            <h3>{task.title}</h3>
                            <span className={`priority ${task.priority}`}>{task.priority}</span>
                        </div>
                        <p className="desc">{task.description}</p>
                        <div className="card-bottom">
                            <select
                                value={task.status}
                                onChange={(e) => handleStatusUpdate(task._id, e.target.value)}
                            >
                                <option value="todo">Todo</option>
                                <option value="in-progress">In Progress</option>
                                <option value="done">Done</option>
                            </select>
                            <button className="delete" onClick={() => handleDelete(task._id)}>
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {totalPages > 1 && (
                <div className="pagination">
                    <button disabled={page === 1} onClick={() => setPage(page - 1)}>
                        Prev
                    </button>
                    <span>
                        Page {page} of {totalPages}
                    </span>
                    <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}