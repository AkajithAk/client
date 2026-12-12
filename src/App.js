import { useState } from 'react';
import './App.css';
import { useMutation, useQuery } from '@apollo/client/react';
import { ADD_USER, DELETE_USER, GET_USERS, UPDATE_USER } from './graphql';

function App() {
  const [form,setForm] = useState({
    name:"",
    email:""
  })
  const [editId,setEditId] = useState("")

  const {data, loading,error} = useQuery(GET_USERS)

  const [addUser] = useMutation(ADD_USER,{
    refetchQueries: [{query:GET_USERS}]
  })
  const [updateUser] = useMutation(UPDATE_USER,{
    refetchQueries: [{query:GET_USERS}]
  })
  const [deleteUser] = useMutation(DELETE_USER,{
    refetchQueries: [{query:GET_USERS}]
  })

  const handleSubmit =async(e)=>{
    e.preventDefault()
    try {
        if(editId){
          // update
          updateUser({
            variables:{
              id: editId,
              name:form.name,
              email: form.email
            }
          })
        }else{
          // add
          await addUser({
            variables:{
              name:form.name,email:form.email
            }
          })
        }

        setForm({...form,
          name:'',email:''
        })
        setEditId("")
    } catch (error) {
      console.log(error)
    }
  }

  const handleEdit=(user)=>{
    setEditId(user.id)
    setForm({...form,name:user.name,email:user.email})
  }
  const handleDelete=async(id)=>{
    // delete
    await deleteUser({
      variables:{
        id
      }
    })
  }


  if (loading) return <h2>Loading...</h2>;

  if (error) return <h2>{error.message}</h2>;

  return (
    <div className="App">
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} placeholder='name' onChange={(e)=>setForm({...form,name:e.target.value})}/>
        <input name="email"placeholder='email' value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})}/>
        <button>{editId?"update":"add"}</button>
      </form>
      {
        data?.getUsers?.map((user)=><div>
          <div>{user.name}</div>
          <div>{user.email}</div>
          <button onClick={()=>handleEdit(user)}>Edit</button>
          <button onClick={()=>handleDelete(user.id)}>Delete</button>
        </div>)
      }
    </div>
  );
}

export default App;
