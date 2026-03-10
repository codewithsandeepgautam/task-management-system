import { useState } from "react"
import TaskForm from "../components/TaskForm"
import TaskList from "../components/TaskList"

export default function Home() {

    const [refresh, setRefresh] = useState(false)

    return (

        <div className="page">

            <h1 className="main-title">
                Task Management System
            </h1>

            <TaskForm refresh={() => setRefresh(!refresh)} />

            <TaskList refresh={refresh} />

        </div>

    )

}