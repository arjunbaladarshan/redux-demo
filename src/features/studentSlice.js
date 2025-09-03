const { createSlice, nanoid } = require("@reduxjs/toolkit");

const initialState = {students:[
  {id:1,name:'arjun'},
  {id:2,name:'bala'},
  {id:3,name:'darshan'}
]}

export const studentSlice = createSlice({
  name:'students',
  reducers:{
    addStudent: (state, action)=>{
      const temp = {
        id: nanoid(),
        name: action.payload
      };
      state.students.push(temp);
    },
    removeStudent: (state,action)=>{
      state.students = state.students.filter(s=>s.id!==action.payload);
    }
  },
  initialState
});
export const {addStudent, removeStudent} = studentSlice.actions
export default studentSlice.reducer
