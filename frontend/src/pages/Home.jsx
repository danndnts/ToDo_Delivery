import React, {useEffect, useState} from 'react'
export default function Home(){
  const [tasks,setTasks]=useState([])
  const [text,setText]=useState('')
  const [user,setUser]=useState(null)
  const [loading,setLoading]=useState(true)

  async function loadUser(){
    const token = localStorage.getItem('token')
    const res = await fetch('http://localhost:4000/api/me',{headers:{Authorization: token}})
    if(res.ok){
      const d = await res.json(); setUser(d)
    }
  }

  async function load(){
    const token = localStorage.getItem('token')
    const res = await fetch('http://localhost:4000/api/tasks',{headers:{Authorization: token}})
    if(res.ok){
      const data = await res.json()
      setTasks(data)
    } else setTasks([])
    setLoading(false)
  }
  useEffect(()=>{ loadUser(); load() },[])
  async function add(e){
    e.preventDefault()
    if(!text) return
    await fetch('http://localhost:4000/api/tasks',{method:'POST',headers:{'Content-Type':'application/json', Authorization: localStorage.getItem('token')},body:JSON.stringify({title:text})})
    setText('')
    load()
  }
  async function toggle(id){
    await fetch('http://localhost:4000/api/tasks/'+id+'/toggle',{method:'PATCH',headers:{Authorization: localStorage.getItem('token')}})
    load()
  }
  async function del(id){
    await fetch('http://localhost:4000/api/tasks/'+id,{method:'DELETE',headers:{Authorization: localStorage.getItem('token')}})
    load()
  }
  function logout(){ localStorage.removeItem('token'); window.location.href='/login' }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="profile">
          <div className="avatar">{user? user.email.charAt(0).toUpperCase() : ''}</div>
          <div className="meta">
            <div className="name">{user ? (user.name || "Usuário") : "Usuário"}</div>
            <div className="small">{user ? user.email : ""}</div>

          </div>
        </div>
        <button className="btn-logout" onClick={logout}>Sair</button>
      </aside>
      <main className="main">
        
        <h2>Minhas Tasks</h2>
        <form onSubmit={add} className="add-form">
          <input value={text} onChange={e=>setText(e.target.value)} placeholder="Nova tarefa" />
          <button>Adicionar</button>
        </form>
        {loading ? <div>Carregando...</div> :
        <ul className="tasks">
          {tasks.map(t=>(
            <li key={t.id} className={t.done? 'done':''}>
              <label>
                <input type="checkbox" checked={t.done} onChange={()=>toggle(t.id)} />
                <span className="title">{t.title}</span>
              </label>
              <button className="del" onClick={()=>del(t.id)}>x</button>
            </li>
          ))}
        </ul>}
      </main>
    </div>
  )
}
