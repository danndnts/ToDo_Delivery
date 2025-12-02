import React, {useState} from 'react'
export default function Register(){
  const [email,setEmail]=useState('')
  const [pass,setPass]=useState('')
  const [name,setName]=useState('')
  const [err,setErr]=useState('')
  function validEmail(e){ return /\S+@\S+\.\S+/.test(e) }
  async function submit(e){
    e.preventDefault()
    setErr('')
    if(!validEmail(email)){ setErr('Email inválido'); return }
    if(pass.length < 4){ setErr('Senha precisa ter ao menos 4 caracteres'); return }
    try{
      const res = await fetch('http://localhost:4000/api/auth/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password:pass,name})})
      const data = await res.json()
      if(res.ok){
        localStorage.setItem('token', data.token)
        window.location.href = '/home'
      } else setErr(data.message || 'erro')
    }catch(e){ setErr('Não foi possível conectar ao backend') }
  }
  return (
    <div className="card fade-in">
      <h2>Registrar</h2>
      <form onSubmit={submit}>
        <input placeholder="Nome (opcional)" value={name} onChange={e=>setName(e.target.value)} /><br/>
        <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} /><br/>
        <input placeholder="password" value={pass} onChange={e=>setPass(e.target.value)} type="password"/><br/>
        <button>Registrar</button>
      </form>
      {err && <div className="err">{err}</div>}
      <div className="small">Já tem conta? <a href="/login">Entrar</a></div>
    </div>
  )
}
