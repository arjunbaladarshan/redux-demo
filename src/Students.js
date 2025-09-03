import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addStudent, removeStudent } from './features/studentSlice';

function Students() {
  const data = useSelector(state=>state.students);
  const [name,setName] = useState("");
  const dispatch = useDispatch();
  return (
    <>
      <input type='text' onChange={e=>setName(e.target.value)} />
      <button onClick={()=>{
        dispatch(addStudent(name));
        setName("");
      }}>Add</button>
      <table border={1}>
        <tbody>
          {
            data.map((stu)=>(
              <tr>
                <td>{stu.id}</td>
                <td>{stu.name}</td>
                <td><button onClick={()=>{
                  dispatch(removeStudent(stu.id))
                }}>Delete</button></td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </>
  )
}

export default Students