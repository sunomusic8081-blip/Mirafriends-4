import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Home, Compass, UserRound, MessageCircle, Sparkles, Gamepad2, Bell, Globe2, Theater, Users, Landmark, BookOpen, Bot, LogOut, Menu, X, WandSparkles, Crown, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { api, API_BASE } from './mf-api.js';
import { useAuth } from './mf-auth-context.jsx';

const mainLinks=[
  {to:'/',label:'Visão geral',icon:Home},
  {to:'/feed',label:'Feed social',icon:Compass},
  {to:'/stories',label:'Stories',icon:Sparkles},
  {to:'/messages',label:'Mensagens',icon:MessageCircle},
  {to:'/profile',label:'Meu perfil',icon:UserRound},
  {to:'/miraculous',label:'Meu Miraculous',icon:WandSparkles},
  {to:'/kwami',label:'Meu Kwami',icon:Sparkles},
  {to:'/mirax',label:'Mirax IA',icon:Bot},
  {to:'/games',label:'MiraGames',icon:Gamepad2}
];
const worlds=[
  {to:'/universes',label:'Multiverso',icon:Globe2},
  {to:'/theatre',label:'Teatro dos Milagres',icon:Theater},
  {to:'/kingdom',label:'Reino dos Kwamis',icon:Sparkles},
  {to:'/clans',label:'Clãs',icon:Users},
  {to:'/museum',label:'Museu dos Universos',icon:Landmark},
  {to:'/legacy',label:'Sistema do Legado',icon:BookOpen},
  {to:'/notifications',label:'Notificações',icon:Bell}
];

export default function Layout(){
  const {user,logout}=useAuth();
  const [mobileOpen,setMobileOpen]=useState(false);
  const [unread,setUnread]=useState(0);
  const navigate=useNavigate();
  useEffect(()=>{
    let mounted=true;
    api('/notifications').then(d=>{if(mounted)setUnread(d.notifications.filter(n=>!n.read_at).length);}).catch(()=>{});
    const socket=io(API_BASE||window.location.origin,{withCredentials:true});
    socket.on('notification:new',(notification)=>{setUnread(value=>value+1);window.dispatchEvent(new CustomEvent('mf:notification-received',{detail:notification}));});
    const adjust=(event)=>setUnread(value=>Math.max(0,value+Number(event.detail||0)));
    window.addEventListener('mf:notifications-delta',adjust);
    return()=>{mounted=false;socket.disconnect();window.removeEventListener('mf:notifications-delta',adjust);};
  },[user?.id]);
  async function leave(){await logout();navigate('/');}
  const navItems=(items)=><div className="nav-group">{items.map(({to,label,icon:Icon})=><NavLink end={to==='/'} key={to} to={to} onClick={()=>setMobileOpen(false)} className={({isActive})=>`nav-link ${isActive?'active':''}`}><Icon size={18}/><span>{label}</span>{to==='/notifications'&&unread>0&&<i className="nav-count">{unread>99?'99+':unread}</i>}</NavLink>)}</div>;
  return <div className="app-shell">
    <header className="mobile-header"><button className="icon-button" onClick={()=>setMobileOpen(v=>!v)} aria-label="Abrir menu">{mobileOpen?<X/>:<Menu/>}</button><div className="brand-mini"><Sparkles size={19}/> MiraFriends</div><NavLink to="/notifications" className="icon-button notification-button"><Bell size={19}/>{unread>0&&<i className="notification-dot"/>}</NavLink></header>
    {mobileOpen&&<button className="mobile-scrim" onClick={()=>setMobileOpen(false)} aria-label="Fechar menu"/>}
    <aside className={`sidebar ${mobileOpen?'open':''}`}>
      <div className="brand-mark sidebar-brand"><span className="brand-emblem"><Sparkles size={21}/></span><div><b>MiraFriends</b><small>UNIVERSO CONECTADO</small></div></div>
      <div className="sidebar-scroll"><div className="user-mini"><div className="avatar">{user?.avatar_url?<img src={user.avatar_url}/>:<UserRound/>}</div><div><b>{user?.display_name}</b><small>@{user?.username}</small></div></div>
        <p className="nav-caption">SEU ESPAÇO</p>{navItems(mainLinks)}
        <p className="nav-caption">UNIVERSOS E COMUNIDADES</p>{navItems(worlds)}
        {(user?.role==='admin'||user?.role==='moderator')&&<><p className="nav-caption">CONTROLE</p>{navItems([{to:'/admin',label:'MiraADM',icon:Crown}])}</>}
      </div>
      <button className="logout-button" onClick={leave}><LogOut size={17}/> Encerrar sessão</button>
      <div className="sidebar-bottom">MIRAFRIENDS <span>5.0</span></div>
    </aside>
    <main className="main-area"><div className="topbar"><div><span className="eyebrow">PORTAL DOS PORTADORES</span><p>Olá, <strong>{user?.display_name}</strong>. Seu universo está ativo.</p></div><div className="topbar-actions"><div className="connection-pill"><i/> Conectado</div><NavLink to="/notifications" className="icon-button notification-button"><Bell size={18}/>{unread>0&&<i className="notification-dot"/>}</NavLink><NavLink to="/profile" className="avatar small-avatar">{user?.avatar_url?<img src={user.avatar_url}/>:<UserRound size={16}/>}</NavLink></div></div><div className="page-wrap"><Outlet/></div></main>
    <nav className="mobile-nav">{[{to:'/',icon:Home},{to:'/feed',icon:Compass},{to:'/messages',icon:MessageCircle},{to:'/miraculous',icon:WandSparkles},{to:'/profile',icon:UserRound}].map(({to,icon:Icon})=><NavLink end={to==='/'} key={to} to={to}><Icon size={20}/></NavLink>)}</nav>
  </div>;
}
