
import react ,{useState,useEffect} from "react"
import axios from 'axios'

const api ='http://localhost:4001/todos'
function App() {
  const [todos,settodos]=useState([])
  const [title,settitle ]=useState('')
  const[edit,setedit]=useState(null)


  const todosload= async ()=>{
    const response=await axios.get(api)
    settodos(response.data)
  }
  useEffect(()=>{
    todosload()
  },[])

  const handlesubmit=async (e)=>{
    e.preventDefault()
    if(!title.trim()) return alert("title is required")
      if(edit){
        await axios.put(`${api}/${edit}`,{title})
        setedit(null)
      }else{
        await axios.post(api,{title}
        )
      }
      settitle('')
      todosload()

  }
  const handleDelete=async(id)=>{
    await axios.delete(`${api}/${id}`)
    todosload()
  }
  const handledit=(todos)=>{
    settitle(todos.title);
    setedit(todos._id)
  }
  const handlestatuschange=async(todos,status)=>{
    await axios.put(`${api}/${todos._id}`,{status})
    todosload()
  }
  return (
    <div>
      <div>
        <h1>TODO MERN</h1>
        <form action="" onSubmit={handlesubmit}>
          <input type="text" placeholder='title'
           value={title} onChange={(e)=>settitle(e.target.value)}/>
          <button>
            {edit? "update":"add"}
          </button>
        </form>
        {todos.map(todos=>(
          <div key={todos._id}>
           <div>
            <h2>
              {todos.title}
            </h2>
            <select name="" id="" value={todos.status}
             onChange={(e)=>handlestatuschange(todos,e.target.value)}>
              <option >pending</option>
              <option>in progress</option>
              <option >completed</option>
            </select>
           </div>
           
           <button onClick={()=>handledit(todos._id)}>edit</button>
           <button onClick={()=>handleDelete(todos._id)}>delete</button>
          </div>
        )
        )}
      </div>
    </div>
  )
}

export default App