import { useEffect, useState } from 'react'
import './App.css'
import { addTaskApi, deleteTaskApi, editStatusApi, editTitleApi, getAllTasksApi } from './services/allApi'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faCheck, faPen, faPlus, faTrash } from '@fortawesome/free-solid-svg-icons'

function App() {
  const [isEditing, setIsEditing] = useState(false)
  const [editingID, setEditingID] = useState(null)
  const [taskTitle, setTaskTitle] = useState("")
  const [editTitle, setEditTitle] = useState("")

  const [taskAddedFlag, setTaskAddedFlag] = useState({})
  const [statusEditedFlag, setStatusEditedFlag] = useState({})
  const [deleteFlag, setDeleteFlag] = useState({})
  const [titleEditedFlag, setTitleEditedFlag] = useState({})
  const [filter, setFilter] = useState('all')

  const [taskList, settaskList] = useState([])
  console.log(taskList)

  const getAllTasks = async () => {
    let result = await getAllTasksApi()
    console.log(result)
    settaskList(result.data)
  }

  const handleAddTask = async () => {
    if (!taskTitle) {
      alert("Enter a title")
      return
    } else {
      const reqBody = { title: taskTitle }
      const result = await addTaskApi(reqBody)
      console.log(result)
      setTaskAddedFlag(result.data)
      setTaskTitle("")
    }
  }

  const handleTitleEdit = async (id) => {

    const reqBody = {
      title : editTitle
    } 
    
    const result = await editTitleApi(id, reqBody)
    setTitleEditedFlag(result.data)
    

    setIsEditing(false)
    setEditingID(null)
    setEditTitle("")
  }

  const handleStatusEdit = async (id) => {
    const reqBody = { isCompleted: "completed" }
    const result = await editStatusApi(id, reqBody)
    console.log(result)
    setStatusEditedFlag(result.data)
  }

  const handleDelete = async (id) => {
    const result = await deleteTaskApi(id)
    setDeleteFlag(result.data)
  }

  useEffect(() => {
    getAllTasks()
  }, [taskAddedFlag, statusEditedFlag, deleteFlag, titleEditedFlag])


  const filteredTasks = taskList.filter((task) => {
    if (filter === 'all') return true
    if (filter === 'active') return task.isCompleted === 'active'
    if (filter === 'completed') return task.isCompleted === 'completed'
    return true
  })

  return (
    <>
      <div className='md:grid grid-cols-3 py-3'>
        <div></div>
        <div className='rounded-lg border md:grid grid-cols-[3fr_1fr] px-3 py-5'>
          <input
            className='border-b text-xl w-full'
            type="text"
            placeholder='Enter Task Title'
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
          />
          <div className='flex justify-center md:justify-end mt-4 md:mt-0'>
            <button onClick={handleAddTask} className='rounded-lg border w-1/2 p-2'>
              <FontAwesomeIcon icon={faPlus} />
            </button>
          </div>
        </div>
        <div></div>
      </div>

      <div className='md:grid grid-cols-3'>
        <div className='flex justify-center items-center'>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className='border rounded-lg w-1/2 p-2'
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className='taskList mt-4 md:mt-0'>
          {filteredTasks?.map((task) => (
            <div key={task._id} className='rounded-lg py-3 border mb-4'>

              {isEditing && editingID === task._id ? (
                <div className='py-3 mb-4 flex justify-between items-center px-4'>
                  <input
                    className='border-b w-3/4'
                    type="text"
                    placeholder='Enter new title'
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                  />
                  <button
                    onClick={() => handleTitleEdit(task._id)}
                    className='border p-2'
                  >
                    <FontAwesomeIcon icon={faArrowRight} />
                  </button>
                </div>
              ) : (
                <div className='flex justify-between items-center px-4'>
                  <h1 className='text-2xl font-semibold'>{task?.title}</h1>
                  <button
                    onClick={() => {
                      setIsEditing(true)
                      setEditingID(task._id)
                      setEditTitle(task.title || "")
                    }}
                    className='rounded-lg border p-2'
                  >
                    <FontAwesomeIcon icon={faPen} />
                  </button>
                </div>
              )}

              <div className='flex justify-between items-center px-4 mt-4'>
                <h1>Status : <span>{task?.isCompleted}</span> </h1>
                {task?.isCompleted === 'active' && (
                  <button
                    onClick={() => { handleStatusEdit(task._id) }} className='rounded-lg border p-2'>
                    <FontAwesomeIcon icon={faCheck} />
                  </button>
                )}
              </div>

              <div className='flex justify-between items-center px-4 mt-4'>
                <h1>Created: <span>{new Date(task.createdAt).toLocaleDateString()}</span></h1>
                <button
                  onClick={() => { handleDelete(task?._id) }} className='rounded-lg border p-2'>
                  <FontAwesomeIcon icon={faTrash} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div></div>
      </div>
    </>
  )
}

export default App
