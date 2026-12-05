import { BrowserRouter, Routes, Route, Navigate, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Layout from './mf-layout.jsx';
import AuthScreen from './mf-auth-screen.jsx';
import { useAuth } from './mf-auth-context.jsx';
import { api } from './mf-api.js';
import { applyMiraculousTheme } from './mf-miraculous-pages.jsx';
import { HomePage, FeedPage, ProfilePage, StoriesPage, MessagesPage, NotificationsPage } from './mf-core-pages.jsx';
import { MiraculousPage, KwamiPage, MiraxPage } from './mf-miraculous-pages.jsx';
import { ModulePage, KingdomPage, GamesPage, AdminPage } from './mf-special-pages.jsx';
import { Sparkles } from 'lucide-react';

function RecoveryPage(){
 const [email,setEmail]=useState('');const [message,setMessage]=useState('');const [error,setError]=useState('');const [busy,setBusy]=useState(false);
 async function submit(e){e.preventDefault();setBusy(true);setError('');setMessage('');try{const d=await api('/auth/request-reset',{method:'POST',body:{email}});setMessage(d.message);}catch(e){setError(e.message);}finally{setBusy(false);}}
 return <main className="auth-screen"><section className="auth-card glass-panel"><div className="brand-mark"><span className="brand-emblem"><Sparkles/></span><b>MiraFriends</b></div><span className="eyebrow">RECUPERAÇÃO DE ACESSO</span><h1>Volte ao seu universo.</h1><p>Informe o e-mail da conta. O envio depende de o serviço de e-mail estar configurado no servidor.</p><form className="stack-form" onSubmit={submit}><label>E-mail<input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label>{error&&<div className="notice error">{error}</div>}{message&&<div className="notice success">{message}</div>}<button className="primary-button" disabled={busy}>{busy?'Enviando…':'Solicitar recuperação'}</button></form><a className="text-button" href="/">Voltar ao acesso</a></section></main>;
}
function ResetPasswordPage(){
 const [params]=useSearchParams();const token=params.get('token')||'';const [password,setPassword]=useState('');const [confirm,setConfirm]=useState('');const [message,setMessage]=useState('');const [error,setError]=useState('');const [busy,setBusy]=useState(false);
 async function submit(e){e.preventDefault();setError('');setMessage('');if(password!==confirm){setError('As senhas não coincidem.');return;}setBusy(true);try{await api('/auth/reset-password',{method:'POST',body:{token,password}});setMessage('Senha alterada. Agora você pode entrar com a nova senha.');}catch(e){setError(e.message);}finally{setBusy(false);}}
 return <main className="auth-screen"><section className="auth-card glass-panel"><div className="brand-mark"><span className="brand-emblem"><Sparkles/></span><b>MiraFriends</b></div><span className="eyebrow">NOVA SENHA</span><h1>Recupere seu acesso.</h1>{!token?<div className="notice error">O link não contém um token válido. Solicite uma nova recuperação.</div>:<form className="stack-form" onSubmit={submit}><label>Nova senha<input type="password" minLength="8" maxLength="128" autoComplete="new-password" required value={password} onChange={e=>setPassword(e.target.value)}/></label><label>Confirme a nova senha<input type="password" minLength="8" maxLength="128" autoComplete="new-password" required value={confirm} onChange={e=>setConfirm(e.target.value)}/></label>{error&&<div className="notice error">{error}</div>}{message&&<div className="notice success">{message}</div>}<button className="primary-button" disabled={busy||!!message}>{busy?'Atualizando…':'Salvar nova senha'}</button></form>}<a className="text-button" href="/">Voltar ao acesso</a></section></main>;
}
function NotFound(){return <div className="empty-state"><span><Sparkles/></span><b>Portal não encontrado</b><p>Este caminho não existe no MiraFriends.</p></div>;}
function AuthenticatedApp(){
 const {user,loading}=useAuth();
 useEffect(()=>{if(user)applyMiraculousTheme(user.selected_kwami||'Tikki',user.theme_mode||'dark');},[user?.selected_kwami,user?.theme_mode,user]);
 if(loading)return <div className="loading-screen"><Sparkles className="spin"/><span>Conectando ao MiraFriends…</span></div>;
 if(!user)return <BrowserRouter><Routes><Route path="/recover" element={<RecoveryPage/>}/><Route path="/reset-password" element={<ResetPasswordPage/>}/><Route path="*" element={<AuthScreen/>}/></Routes></BrowserRouter>;
 return <BrowserRouter><Routes><Route element={<Layout/>}>
   <Route path="/" element={<HomePage/>}/><Route path="/feed" element={<FeedPage/>}/><Route path="/profile" element={<ProfilePage/>}/><Route path="/stories" element={<StoriesPage/>}/><Route path="/messages" element={<MessagesPage/>}/><Route path="/notifications" element={<NotificationsPage/>}/>
   <Route path="/miraculous" element={<MiraculousPage/>}/><Route path="/kwami" element={<KwamiPage/>}/><Route path="/mirax" element={<MiraxPage/>}/><Route path="/games" element={<GamesPage/>}/>
   <Route path="/universes" element={<ModulePage module="universes"/>}/><Route path="/theatre" element={<ModulePage module="theatre"/>}/><Route path="/clans" element={<ModulePage module="clans"/>}/><Route path="/museum" element={<ModulePage module="museum"/>}/><Route path="/legacy" element={<ModulePage module="legacy"/>}/><Route path="/kingdom" element={<KingdomPage/>}/><Route path="/admin" element={user.role==='admin'||user.role==='moderator'?<AdminPage/>:<Navigate to="/" replace/>}/>
   <Route path="*" element={<NotFound/>}/></Route></Routes></BrowserRouter>;
}
export default function App(){return <AuthenticatedApp/>;}
