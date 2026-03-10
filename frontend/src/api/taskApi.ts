import axios from "axios"

const API = axios.create({
  baseURL: "http://localhost:5000/api"
})

export const getTasks = (params:any) =>
  API.get("/tasks", { params })

export const createTask = (data:any) =>
  API.post("/tasks", data)

export const updateStatus = (id:string,status:string)=>
  API.patch(`/tasks/${id}`,{status})

export const deleteTask = (id:string)=>
  API.delete(`/tasks/${id}`)