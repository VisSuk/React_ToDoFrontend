import { commonApi } from "./commonApi"
import { serverUrl } from "./serverUrl"

export const getAllTasksApi = async() => {
    return await commonApi('GET', `${serverUrl}/get-alltasks`)
}

export const addTaskApi = async(reqBody) => {
    return await commonApi('POST', `${serverUrl}/addTask`, reqBody)
}

export const editTitleApi = async(id, reqBody) => {
    return await commonApi('PUT', `${serverUrl}/edit-tasktitle/${id}`, reqBody)
}


export const editStatusApi = async(id, reqBody) => {
    return await commonApi('PUT', `${serverUrl}/edit-taskstatus/${id}`, reqBody)
}

export const deleteTaskApi = async(id) => {
    return await commonApi('DELETE', `${serverUrl}/delete-task/${id}`)
}