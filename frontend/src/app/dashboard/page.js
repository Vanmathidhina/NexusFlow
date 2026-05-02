'use client';

import { useState, useEffect } from 'react';
import { db, auth } from '@/lib/firebase';
import { collection, addDoc, query, onSnapshot, where, doc, updateDoc, orderBy } from 'firebase/firestore';
import { onAuthStateChanged, signOut } from 'firebase/auth';

const COLUMNS = [
  { id: 'todo', label: 'To Do', icon: '📋' },
  { id: 'in-progress', label: 'In Progress', icon: '🔄' },
  { id: 'done', label: 'Done', icon: '✅' },
];

const MOCK_PROJECTS = [
  { id: 1, name: 'General', color: '#6366f1' },
  { id: 2, name: 'Website', color: '#8b5cf6' },
  { id: 3, name: 'Mobile', color: '#10b981' },
];

/**
 * DashboardPage Component
 * Handles the main project management interface including Kanban, 
 * Task List, and AI Assistant integration.
 */
export default function DashboardPage() {
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);
  const [activeView, setActiveView] = useState('board');
  const [showAIPanel, setShowAIPanel] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiMessages, setAiMessages] = useState([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [showNewTask, setShowNewTask] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
  // New Task Form State
  const [newTask, setNewTask] = useState({ title: '', desc: '', priority: 'medium', project: 'General' });

  // 1. Handle Auth
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (u) {
        setUser(u);
      } else {
        window.location.href = '/login';
      }
    });
    return () => unsub();
  }, []);

  // 2. Fetch Tasks from Firestore
  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, 'tasks'), 
      where('userId', '==', user.uid)
    );
    const unsub = onSnapshot(q, (snapshot) => {
      const taskList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTasks(taskList);
    });
    return () => unsub();
  }, [user]);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;
    
    try {
      await addDoc(collection(db, 'tasks'), {
        ...newTask,
        status: 'todo',
        userId: user.uid,
        createdAt: new Date().toISOString()
      });
      setShowNewTask(false);
      setNewTask({ title: '', desc: '', priority: 'medium', project: 'General' });
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  const handleAISubmit = async (e) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    const userMsg = aiInput;
    setAiMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setAiInput('');
    setAiLoading(true);

    try {
      const res = await fetch('/api/ai/generate-tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userMsg }),
      });
      const data = await res.json();
      setAiMessages(prev => [...prev, { role: 'ai', content: data.response || data.detail || 'AI generated tasks successfully!' }]);
    } catch {
      setAiMessages(prev => [...prev, { role: 'ai', content: 'Here are suggested tasks based on your description:\n\n• Set up project structure\n• Design database schema\n• Create API endpoints\n• Build UI components\n• Write unit tests\n• Deploy to production\n\n(Check your backend connection)' }]);
    }
    setAiLoading(false);
  };

  const priorityBadge = (p) => {
    const cls = p === 'high' ? 'badge-danger' : p === 'medium' ? 'badge-warning' : 'badge-success';
    return <span className={`badge ${cls}`}>{p}</span>;
  };

  const handleSignOut = async () => {
    await signOut(auth);
    window.location.href = '/';
  };

  return (
    <div className="dashboard">
      <aside className={`sidebar ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="8" fill="url(#slg)" />
              <path d="M8 14L12 10L16 14L20 10" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M8 18L12 14L16 18L20 14" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
              <defs><linearGradient id="slg" x1="0" y1="0" x2="28" y2="28"><stop stopColor="#6366f1"/><stop offset="1" stopColor="#8b5cf6"/></linearGradient></defs>
            </svg>
            {!sidebarCollapsed && <span className="nav-brand-text">NexusFlow</span>}
          </div>
          <button className="btn-icon" onClick={() => setSidebarCollapsed(!sidebarCollapsed)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label">{!sidebarCollapsed && 'MENU'}</div>
          <button className="sidebar-item sidebar-item-active">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
            {!sidebarCollapsed && <span>Dashboard</span>}
          </button>
          <button className="sidebar-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
            {!sidebarCollapsed && <span>Projects</span>}
          </button>
        </nav>

        {!sidebarCollapsed && (
          <div className="sidebar-projects">
            <div className="sidebar-section-label">PROJECTS</div>
            {MOCK_PROJECTS.map(p => (
              <button key={p.id} className="sidebar-item">
                <span className="sidebar-project-dot" style={{ background: p.color }}></span>
                <span>{p.name}</span>
              </button>
            ))}
          </div>
        )}

        <div className="sidebar-footer">
          <button className="sidebar-item" onClick={handleSignOut}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            {!sidebarCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dash-topbar" role="banner">
          <div className="dash-topbar-left">
            <h1 className="dash-page-title">Project Workspace</h1>
            <span className="dash-date">{new Date().toLocaleDateString()}</span>
          </div>
          <div className="dash-topbar-right">
            <button 
              className="btn btn-secondary" 
              onClick={() => setShowNewTask(true)}
              aria-label="Create a new task"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
              New Task
            </button>
            <button 
              className="btn btn-primary" 
              onClick={() => setShowAIPanel(!showAIPanel)}
              aria-label="Toggle Gemini AI Assistant"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a4 4 0 0 1 4 4c0 1.95-1.4 3.58-3.25 3.93"/><circle cx="12" cy="12" r="10"/></svg>
              AI Assistant
            </button>
            <div className="avatar">{user?.email?.[0].toUpperCase()}</div>
          </div>
        </header>

        <div className="stats-row">
          <div className="stat-card glass-card">
            <div className="stat-icon" style={{ background: 'rgba(99,102,241,0.12)', color: '#818cf8' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
            </div>
            <div>
              <div className="stat-value">{tasks.length}</div>
              <div className="stat-label">Total Tasks</div>
            </div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-icon" style={{ background: 'rgba(245,158,11,0.12)', color: '#fbbf24' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
            </div>
            <div>
              <div className="stat-value">{tasks.filter(t => t.status === 'in-progress').length}</div>
              <div className="stat-label">In Progress</div>
            </div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-icon" style={{ background: 'rgba(16,185,129,0.12)', color: '#34d399' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
            </div>
            <div>
              <div className="stat-value">{tasks.filter(t => t.status === 'done').length}</div>
              <div className="stat-label">Completed</div>
            </div>
          </div>
        </div>

        <div className="view-tabs">
          <button className={`view-tab ${activeView === 'board' ? 'view-tab-active' : ''}`} onClick={() => setActiveView('board')}>Board</button>
          <button className={`view-tab ${activeView === 'list' ? 'view-tab-active' : ''}`} onClick={() => setActiveView('list')}>List</button>
        </div>

        {activeView === 'board' && (
          <div className="kanban-board">
            {COLUMNS.map(col => (
              <div key={col.id} className="kanban-column">
                <div className="kanban-column-header">
                  <span>{col.icon} {col.label}</span>
                  <span className="kanban-count">{tasks.filter(t => t.status === col.id).length}</span>
                </div>
                <div className="kanban-cards">
                  {tasks.filter(t => t.status === col.id).map(task => (
                    <div key={task.id} className="kanban-card glass-card">
                      <div className="kanban-card-top">{priorityBadge(task.priority)}</div>
                      <h4 className="kanban-card-title">{task.title}</h4>
                      <div className="kanban-card-meta">
                        <span className="kanban-card-project">{task.project}</span>
                        <div className="kanban-actions" style={{ display: 'flex', gap: '4px' }}>
                          {task.status !== 'todo' && <button className="btn-icon" style={{width:'24px', height:'24px'}} onClick={() => updateTaskStatus(task.id, 'todo')}>⏮</button>}
                          {task.status !== 'in-progress' && <button className="btn-icon" style={{width:'24px', height:'24px'}} onClick={() => updateTaskStatus(task.id, 'in-progress')}>🔄</button>}
                          {task.status !== 'done' && <button className="btn-icon" style={{width:'24px', height:'24px'}} onClick={() => updateTaskStatus(task.id, 'done')}>✅</button>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeView === 'list' && (
          <div className="task-list">
            <div className="task-list-header">
              <span>Task</span><span>Project</span><span>Priority</span><span>Status</span>
            </div>
            {tasks.map(task => (
              <div key={task.id} className="task-list-row glass-card">
                <span className="task-list-title">{task.title}</span>
                <span className="task-list-project">{task.project}</span>
                <span>{priorityBadge(task.priority)}</span>
                <span className={`badge badge-${task.status === 'done' ? 'success' : task.status === 'in-progress' ? 'warning' : 'primary'}`}>
                  {task.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </main>

      {showAIPanel && (
        <div className="ai-panel">
          <div className="ai-panel-header">
            <h3>🤖 Gemini AI Assistant</h3>
            <button className="btn-icon" onClick={() => setShowAIPanel(false)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </div>
          <div className="ai-panel-body">
            {aiMessages.length === 0 && (
              <div className="ai-empty">
                <p>Describe your project and I'll break it down into tasks.</p>
              </div>
            )}
            {aiMessages.map((msg, i) => (
              <div key={i} className={`ai-msg ai-msg-${msg.role}`}>
                <div className="ai-msg-content">{msg.content}</div>
              </div>
            ))}
            {aiLoading && <div className="ai-msg ai-msg-ai"><div className="ai-msg-content">Thinking...</div></div>}
          </div>
          <form className="ai-panel-input" onSubmit={handleAISubmit}>
            <input className="input" placeholder="Describe project..." value={aiInput} onChange={(e) => setAiInput(e.target.value)} />
            <button type="submit" className="btn btn-primary" disabled={aiLoading}>Send</button>
          </form>
        </div>
      )}

      {showNewTask && (
        <div className="modal-overlay" onClick={() => setShowNewTask(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Create New Task</h2>
              <button className="btn-icon" onClick={() => setShowNewTask(false)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>
            <form className="modal-form" onSubmit={handleAddTask}>
              <div className="form-group">
                <label className="form-label">Task Title</label>
                <input className="input" placeholder="What needs to be done?" value={newTask.title} onChange={e => setNewTask({...newTask, title: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="input" placeholder="Add details..." value={newTask.desc} onChange={e => setNewTask({...newTask, desc: e.target.value})}></textarea>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Priority</label>
                  <select className="input" value={newTask.priority} onChange={e => setNewTask({...newTask, priority: e.target.value})}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Project</label>
                  <select className="input" value={newTask.project} onChange={e => setNewTask({...newTask, project: e.target.value})}>
                    {MOCK_PROJECTS.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                  </select>
                </div>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }}>Create Task</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
