import { useState } from 'react';
import { Sparkles, ShieldCheck, UserRound, LockKeyhole, Mail } from 'lucide-react';
import { useAuth } from './mf-auth-context.jsx';

export default function AuthScreen(){
  const {login,register}=useAuth();
  const [mode,setMode]=useState('login');
  const [form,setForm]=useState({login:'',username:'',displayName:'',email:'',password:''});
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  const change=(key,value)=>setForm((current)=>({...current,[key]:value}));
  async function submit(event){
    event.preventDefault(); setError(''); setBusy(true);
    try {
      if(mode==='login') await login(form.login,form.password);
      else await register({username:form.username,displayName:form.displayName,email:form.email,password:form.password});
    } catch(e){setError(e.message);} finally{setBusy(false);}
  }
  return <main className="auth-screen">
    <div className="auth-orb auth-orb-a"/><div className="auth-orb auth-orb-b"/>
    <section className="auth-card glass-panel">
      <div className="brand-mark"><span className="brand-emblem"><Sparkles size={25}/></span><div><b>MiraFriends</b><small>Seu universo começa aqui</small></div></div>
      <div className="auth-intro"><span className="eyebrow">PORTAL DE ACESSO</span><h1>{mode==='login'?'Entre no seu universo.':'Crie sua identidade.'}</h1><p>Uma rede social mágica, feita para portadores, criadores e exploradores.</p></div>
      <div className="auth-tabs"><button className={mode==='login'?'active':''} onClick={()=>setMode('login')}>Entrar</button><button className={mode==='register'?'active':''} onClick={()=>setMode('register')}>Criar conta</button></div>
      <form className="stack-form" onSubmit={submit}>
        {mode==='register'&&<><label>Nome de usuário<input required minLength="3" maxLength="32" value={form.username} onChange={e=>change('username',e.target.value)} placeholder="seu.usuario"/></label><label>Nome de exibição<input required minLength="2" maxLength="80" value={form.displayName} onChange={e=>change('displayName',e.target.value)} placeholder="Como quer aparecer"/></label><label>E-mail<input required type="email" value={form.email} onChange={e=>change('email',e.target.value)} placeholder="voce@email.com"/></label></>}
        {mode==='login'?<label>Usuário, e-mail ou MiraCode<input required value={form.login} onChange={e=>change('login',e.target.value)} placeholder="MiraCode ou usuário" autoComplete="username"/></label>:null}
        <label>Senha<input required type="password" minLength="8" value={form.password} onChange={e=>change('password',e.target.value)} placeholder="Mínimo de 8 caracteres" autoComplete={mode==='login'?'current-password':'new-password'}/></label>
        {error&&<div className="notice error">{error}</div>}
        <button className="primary-button wide" disabled={busy}>{busy?'Conectando…':mode==='login'?'Entrar no MiraFriends':'Criar minha conta'} <Sparkles size={17}/></button>
      </form>
      {mode==='login'&&<a className="text-button recovery-link" href="/recover">Esqueci minha senha</a>}
      <div className="auth-foot"><ShieldCheck size={15}/> Sessão protegida e dados armazenados no servidor.</div>
    </section>
    <div className="auth-caption">MIRAFRIENDS <span>•</span> UM UNIVERSO DE POSSIBILIDADES</div>
  </main>;
}
