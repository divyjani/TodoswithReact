import React, { useEffect, useState } from 'react'
import './Todos.css'
const Todos = () => {

const [todos,setTodos]=useState([]);
const [todo,setTodo]=useState("");
const[id,setId]=useState(1);
const [search,setSearch]=useState("");
  // {
  // id:1,
  // text:"",
// }
useEffect(()=>{
 let item = localStorage.getItem("todos") 
 setTodos(item ? JSON.parse(item) : []);
},[]);

const savetoLS = async()=>
{
  await localStorage.setItem("todos",JSON.stringify(todos));
}


 let filteredsearch= todos.filter((todo)=>{
   return todo.todo.toLowerCase().includes(search.toLowerCase());
});
console.log(filteredsearch);


const handleAdd=()=>{
  if(todo.trim() !==""){
   
    setTodos([...todos,{id:Date.now(),isCompleted:false,todo:todo }]);
 
  //  setTodo({
  //   text:"",
  //   id:id++,
  //  });
     setTodo("");
    console.log(todo,todos,id);
    savetoLS();
  }
}

const handleEdit=(e,item)=>{
 let existing=todos.find((todo)=>todo.id==item.id);
 setTodo(existing.todo);
 let newtodos= todos.filter((todo)=>todo.id!==item.id);
setTodos(newtodos);
     savetoLS();
}

const handleDel=(e,item)=>{
 console.log(item);
let newtodos= todos.filter((todo)=>todo.id!==item.id);
setTodos(newtodos);
console.log(newtodos);
    savetoLS();
}

const handleCheck = (item)=>{
  console.log(item);
  const mytodos=todos.map((todo)=>{
    todo.id === item.id ? todo.isCompleted = !todo.isCompleted : todo
  return todo;
}); 
  console.log(mytodos);
  setTodos(mytodos);
      savetoLS();
}

  return (
    <>
    <div className='todo-container'>
      <div>
        <h1>Todo List</h1>
        <input 
          type="text" 
          value={todo} 
          onChange={(e) => setTodo(e.target.value
            )} 
          placeholder="Add a new todo" 
        />
        <button onClick={handleAdd} >
        Add Todo</button>
      </div>
      {/* <a href='/search'>
      <button>Search</button></a> */}
      
      <div>
        {todos.map((item)=>{
         return <div key={item.id} className='todos' >
            <input type='checkbox' onChange={(e)=>handleCheck(item)} checked={item.isCompleted} />
            <p style={{ textDecoration: item.isCompleted ? "line-through" : "none" }}>{item.todo} </p>
            <div className='btns'>
              <button onClick={(e)=>handleEdit(e,item)}>Edit</button>
              <button onClick={(e)=>handleDel(e,item)}>delete</button>
              </div>
          </div>
        })
        }
      </div>
     <input 
          type="text" 
          value={search} 
          onChange={(e) => setSearch(e.target.value
            )} 
          placeholder="Search ..." 
        />
     {filteredsearch.map((item)=>{
     return <div>
        {item.todo}
      </div>
      })
     }
    </div>
      
    </>
  )
}

export default Todos
