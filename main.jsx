import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Activity, BookOpen, Check, CircleHelp, Compass, LayoutDashboard, Plus, Sparkles, Target, Trash2 } from "lucide-react";
import "./styles.css";

const starterHabits = [
  { id: 1, name: "Leer un rato", category: "Aprendizaje", done: false },
  { id: 2, name: "Ordenar mi espacio", category: "Rutina", done: false },
  { id: 3, name: "Repasar lo aprendido", category: "Estudio", done: false },
];
const starterTasks = [
  { id: 1, name: "Preparar la semana", status: "Pendiente" },
  { id: 2, name: "Organizar apuntes", status: "En curso" },
];
const starterNotes = [
  { id: 1, title: "¿Qué es una hipótesis?", type: "Concepto", body: "Una explicación provisional que se puede analizar con argumentos y evidencias." },
  { id: 2, title: "Escenario ficticio", type: "Simulación", body: "Describir qué podría ocurrir en un ejemplo inventado y qué ideas se pueden aprender." },
];

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function App() {
  const [page, setPage] = useState("home");
  const [habits, setHabits] = useState(() => read("lt-habits", starterHabits));
  const [tasks, setTasks] = useState(() => read("lt-tasks", starterTasks));
  const [notes, setNotes] = useState(() => read("lt-notes", starterNotes));
  const [habitInput, setHabitInput] = useState("");
  const [taskInput, setTaskInput] = useState("");
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");
  useEffect(() => localStorage.setItem("lt-habits", JSON.stringify(habits)), [habits]);
  useEffect(() => localStorage.setItem("lt-tasks", JSON.stringify(tasks)), [tasks]);
  useEffect(() => localStorage.setItem("lt-notes", JSON.stringify(notes)), [notes]);
  const completed = habits.filter(h => h.done).length;
  const nav = [
    ["home", "Resumen", LayoutDashboard], ["life", "Life Tracker", Compass], ["learn", "Diario de aprendizaje", BookOpen]
  ];
  const addHabit = () => { if (!habitInput.trim()) return; setHabits([...habits, {id: Date.now(), name: habitInput.trim(), category:"Personal", done:false}]); setHabitInput(""); };
  const addTask = () => { if (!taskInput.trim()) return; setTasks([...tasks, {id:Date.now(), name:taskInput.trim(), status:"Pendiente"}]); setTaskInput(""); };
  const addNote = () => { if (!noteTitle.trim() || !noteBody.trim()) return; setNotes([...notes, {id:Date.now(), title:noteTitle.trim(), type:"Reflexión", body:noteBody.trim()}]); setNoteTitle(""); setNoteBody(""); };
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Sparkles size={18}/></div><div><b>MY SPACE</b><small>tu espacio personal</small></div></div>
      <div className="nav-label">ESPACIO DE TRABAJO</div>
      {nav.map(([id,label,Icon]) => <button key={id} className={`nav-item ${page===id?"active":""}`} onClick={()=>setPage(id)}><Icon size={17}/>{label}</button>)}
      <div className="side-note"><CircleHelp size={17}/><span>Tus datos se guardan en este navegador.</span></div>
      <div className="side-bottom">HECHO PARA AVANZAR<br/><span>un día a la vez ✦</span></div>
    </aside>
    <main className="main">
      <header className="topbar"><div className="crumb">MY SPACE <span>/</span> {page==="home"?"RESUMEN":page==="life"?"LIFE TRACKER":"APRENDIZAJE"}</div><div className="today">{new Date().toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long"})}</div></header>
      {page==="home" && <section>
        <div className="hero"><div><div className="eyebrow">TU PANEL PERSONAL</div><h1>Un poco mejor,<br/><em>cada día.</em></h1><p>Un espacio sencillo para organizar tus hábitos, tus tareas y lo que vas aprendiendo.</p><button className="primary" onClick={()=>setPage("life")}>Ir a mi Life Tracker <span>↗</span></button></div><div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="sun">✦</div><div className="art-caption">FOCUS ON<br/>YOUR GROWTH</div></div></div>
        <div className="section-head"><div><div className="eyebrow">VISTA GENERAL</div><h2>Tu espacio, hoy</h2></div><span className="muted">Pequeños pasos cuentan</span></div>
        <div className="stats"><div className="stat"><span>HÁBITOS COMPLETADOS</span><strong>{completed}<small> / {habits.length}</small></strong><div className="progress"><i style={{width:`${habits.length?completed/habits.length*100:0}%`}}/></div></div><div className="stat"><span>TAREAS PENDIENTES</span><strong>{tasks.filter(t=>t.status!=="Hecho").length}</strong><small>por organizar</small></div><div className="stat"><span>IDEAS GUARDADAS</span><strong>{notes.length}</strong><small>en tu diario de aprendizaje</small></div></div>
        <div className="home-grid"><div className="panel"><div className="panel-head"><h3>Hábitos de hoy</h3><button className="text-button" onClick={()=>setPage("life")}>Ver todos ↗</button></div>{habits.slice(0,4).map(h=><div className="check-row" key={h.id}><button className={`check ${h.done?"checked":""}`} onClick={()=>setHabits(habits.map(x=>x.id===h.id?{...x,done:!x.done}:x))}>{h.done&&<Check size={14}/>}</button><span className={h.done?"done":""}>{h.name}</span><small>{h.category}</small></div>)}</div><div className="panel dark-panel"><div className="eyebrow">RECORDATORIO</div><h3>El progreso no tiene que ser perfecto.</h3><p>Elige una cosa importante y empieza por ahí. Puedes ajustar tus objetivos cuando lo necesites.</p><div className="quote-mark">“</div></div></div>
      </section>}
      {page==="life" && <section><div className="page-intro"><div className="eyebrow">ORGANIZA TU DÍA</div><h1>Life <em>Tracker.</em></h1><p>Hábitos y tareas en un mismo lugar.</p></div><div className="life-grid"><div className="panel"><div className="panel-head"><h3><Target size={18}/> Hábitos</h3><span className="pill">{completed}/{habits.length} hechos</span></div><div className="add-line"><input value={habitInput} onChange={e=>setHabitInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addHabit()} placeholder="Añadir un hábito..."/><button onClick={addHabit}><Plus size={17}/></button></div>{habits.map(h=><div className="check-row" key={h.id}><button className={`check ${h.done?"checked":""}`} onClick={()=>setHabits(habits.map(x=>x.id===h.id?{...x,done:!x.done}:x))}>{h.done&&<Check size={14}/>}</button><span className={h.done?"done":""}>{h.name}</span><small>{h.category}</small><button className="delete" onClick={()=>setHabits(habits.filter(x=>x.id!==h.id))}><Trash2 size={14}/></button></div>)}</div><div className="panel"><div className="panel-head"><h3><Activity size={18}/> Tareas</h3></div><div className="add-line"><input value={taskInput} onChange={e=>setTaskInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addTask()} placeholder="Añadir una tarea..."/><button onClick={addTask}><Plus size={17}/></button></div>{tasks.map(t=><div className="task-row" key={t.id}><span>{t.name}</span><select value={t.status} onChange={e=>setTasks(tasks.map(x=>x.id===t.id?{...x,status:e.target.value}:x))}><option>Pendiente</option><option>En curso</option><option>Hecho</option></select><button className="delete" onClick={()=>setTasks(tasks.filter(x=>x.id!==t.id))}><Trash2 size={14}/></button></div>)}</div></div><div className="tip"><Sparkles size={17}/> Consejo: empieza con pocos hábitos que sean realistas y significativos para ti.</div></section>}
      {page==="learn" && <section><div className="page-intro"><div className="eyebrow">CURIOSIDAD Y REFLEXIÓN</div><h1>Diario de <em>aprendizaje.</em></h1><p>Guarda conceptos, preguntas y escenarios inventados para aprender a pensar con calma.</p></div><div className="panel note-composer"><h3>Nueva nota</h3><input value={noteTitle} onChange={e=>setNoteTitle(e.target.value)} placeholder="Título o concepto"/><textarea value={noteBody} onChange={e=>setNoteBody(e.target.value)} placeholder="¿Qué has aprendido? ¿Qué dudas te quedan?"/><button className="primary" onClick={addNote}>Guardar reflexión <span>↗</span></button></div><div className="notes-grid">{notes.map(n=><article className="note-card" key={n.id}><div className="note-top"><span className="pill">{n.type}</span><button className="delete" onClick={()=>setNotes(notes.filter(x=>x.id!==n.id))}><Trash2 size={14}/></button></div><h3>{n.title}</h3><p>{n.body}</p></article>)}</div><div className="safety-note"><BookOpen size={17}/> Este diario es exclusivamente educativo: conceptos, hipótesis ficticias y reflexión. No registra operaciones ni propone decisiones de inversión.</div></section>}
      <footer>MY SPACE <span>·</span> ORGANIZA · APRENDE · REFLEXIONA</footer>
    </main>
  </div>;
}
createRoot(document.getElementById("root")).render(<App/>);