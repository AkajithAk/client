import { useState } from 'react';
import './App.css';
import { useMutation, useQuery } from '@apollo/client/react';
import { ADD_USER, DELETE_USER, GET_USER, UPDATE_USER } from './graphqlQuery';

function App() {
  const [form,setForm] = useState({
    name:"",
    email:""
  })

  const [editId,setEditId] = useState('')

  // graphqlQuery

  const {data,loading,error} = useQuery(GET_USER)
console.log(data,"datadata")
  const [addUser] = useMutation(ADD_USER,{
    refetchQueries:[{query:GET_USER}]
  })
  const [updateUser] = useMutation(UPDATE_USER,{
    refetchQueries:[{query:GET_USER}]
  })
  const [deleteUser] = useMutation(DELETE_USER,{
    refetchQueries:[{query:GET_USER}]
  })


  const handleSubmit = async(e)=>{
    e.preventDefault()
    try {
      if(editId){
        // update
        await updateUser({
          variables:{
            id: editId,
            name:form.name,
            email:form.email
          }
        })
      }else{
        // add
        await addUser({
          variables:{
            name:form.name,
            email:form.email
          }
        })
      }

      setForm({...form,name:'',email:""})
      setEditId("")
      
    } catch (error) {
      console.log(error)
    }
  }

  const handeEdit = (user) =>{
    setEditId(user.id)
    setForm({...form,name:user.name,email:user.email})
  }
  const handeDelete = async(id) =>{
    await deleteUser({
      variables:{
        id
      }
    })
  }
  if(loading) return <h1>Loading...</h1>
  if(error) return <h1>{error.message}</h1>

  return (
    <div className="App">
        <form onSubmit={handleSubmit}>
          <input name="name" placeholder='name' onChange={(e)=>setForm({...form,name:e.target.value})} value={form.name} />
          <input name="email" placeholder='email' onChange={(e)=>setForm({...form,email:e.target.value})} value={form.email} />
          <button>{editId?"Update":"Add"}</button>
        </form>

        {
          data.getUsers.map(user=><div>
            <div>{user.name}</div>
            <div>{user.email}</div>
            <button onClick={()=>handeEdit(user)}>Edit</button>
            <button onClick={()=>handeDelete(user.id)}>Delete</button>
          </div>)
        }
    </div>
  );
}

export default App;
