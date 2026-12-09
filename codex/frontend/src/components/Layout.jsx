import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { navItems } from '../data/mockData';
const icons = ['D','E','+','C','B','R'];
export function Layout({ appData }) {
  const location = useLocation();
  const title = navItems.find((item) => item.to === location.pathname)?.label || 'Dashboard';
  return <div className="app-shell"><aside className="sidebar"><NavLink to="/dashboard" className="brand"><span className="brand-mark">ef</span><span>expense<span className="brand-light">flow</span><small>PERSONAL FINANCE</small></span></NavLink><div className="side-label">MENU</div><nav>{navItems.map((item,index)=><NavLink key={item.to} to={item.to} className={({isActive})=>`nav-item ${isActive?'active':''}`}><span className="nav-icon">{icons[index]}</span>{item.label}</NavLink>)}</nav><div className="sidebar-bottom"><div className="upgrade"><span className="sparkle">✦</span><b>Make money feel simple</b><p>See where your rupees go.</p><NavLink to="/reports">Explore insights →</NavLink></div><div className="side-profile"><div className="avatar">AK</div><div><b>Arjun Kumar</b><small>Personal account</small></div></div></div></aside><main className="main-area"><header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>{title}</b></div><div className="top-actions"><label className="global-search"><span>⌕</span><input placeholder="Search anything..."/><kbd>⌘ K</kbd></label><button className="icon-button" aria-label="Notifications">♧<i/></button><div className="avatar small-avatar">AK</div></div></header><div className="page-content"><Outlet context={appData}/></div></main></div>;
}
