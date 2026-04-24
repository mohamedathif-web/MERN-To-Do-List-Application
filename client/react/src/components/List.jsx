import React, { useEffect } from 'react'
import { useState } from 'react'
import TaskList from './TaskList';
import axios from 'axios';
import "./index.css";

const List = () => {
    const [task, setTask] = useState([])
    const [name, setName] = useState("");
    const [taskName, setTaskName] = useState([])
    const handleClick  = async () => {
      if(name === "" & name.trim() === "") return
      setName(name.trim())
      let res = await axios.get("http://localhost:3000/task");
      let tasks = res.data;
      let duplicates = tasks.filter((item) => {
        return item.taskName === name;
    })
      if(duplicates.length > 0) {
        alert("This name already exist");
        return;
      }
      //  setTaskName([...taskName, name]); 

        await axios.post("http://localhost:3000/task", {data: {name: name, id: Date.now()}}).then((res) => setTask(res.data)).catch((err) => console.log(err));
        setName("");
    }

    useEffect(() => {
      axios.get("http://localhost:3000/task").then((res) => setTask(res.data)).catch(e => console.log(e)) 
    }, [])

  return (
    <>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" ? handleClick() : null} placeholder='Enter tasks...'/>
      <button onClick={handleClick}>submit</button>
      <TaskList task = {task} setTask = {setTask}/>
    </>
  )
}

export default List
