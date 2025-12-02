import React, {useState} from 'react'
export default function Login(){
  const params = new URLSearchParams(window.location.search)
  const successMsg = params.get("success") === "1"
  const [email,setEmail]=useState('')
  const [pass,setPass]=useState('')
  const [err,setErr]=useState('')
  function validEmail(e){ return /\S+@\S+\.\S+/.test(e) }
  async function submit(e){
    e.preventDefault()
    setErr('')
    if(!validEmail(email)){ setErr('Email inválido'); return }
    if(pass.length < 1){ setErr('Senha necessária'); return }
    try{
      const res = await fetch('http://localhost:4000/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password:pass})})
      const data = await res.json()
      if(res.ok){
        localStorage.setItem('token', data.token)
        window.location.href = '/home'
      } else {
        setErr(data.message || 'erro')
      }
    }catch(err){ setErr('Unable to connect to backend') }
    
  }
  return (
    <div className="card slide-up"> 
      {successMsg && (
        <div className="success">
          Conta criada com sucesso! Faça login.
        </div>)}
      <img src="img/logo.png" alt="logo" className="logo" />

      <h2>Login</h2>
      
      <form onSubmit={submit}>
        <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} /><br/>
        <input placeholder="password" value={pass} onChange={e=>setPass(e.target.value)} type="password"/><br/>
        <button>Entrar</button>
      </form>
      {err && <div className="err">{err}</div>}
      <div className="small">Não possui login? <a href="/register">Registre-se</a></div>
    </div>
  )
}
