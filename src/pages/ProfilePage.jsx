import Header from "../components/Header.jsx";
import "./ProfilePage.css";

export default function ProfilePage({ email, templates, onEdit, onCreate, onSignOut, theme, onThemeChange, busy }) {
  return <section className="page profile-page">
    <Header eyebrow="Your training space" title="Profile" />
    <div className="card profile-account"><div className="profile-avatar" aria-hidden="true">{(email || "U")[0].toUpperCase()}</div><div><span>Signed in as</span><strong>{email}</strong></div><button type="button" onClick={onSignOut} disabled={busy}>Sign out</button></div>
    <div className="card profile-appearance"><div><strong>Dark mode</strong><span>Appearance on this device</span></div><button type="button" role="switch" aria-checked={theme === "dark"} aria-label="Dark mode" className="theme-switch" onClick={() => onThemeChange(theme === "dark" ? "light" : "dark")}><span /></button></div>
    <div className="profile-section-heading"><div><h2>Your workouts</h2><p>Build and edit your sessions.</p></div><button type="button" className="profile-add" onClick={onCreate}>+ New</button></div>
    {templates.length ? <div className="profile-workouts">{templates.map((template, index) => <button type="button" className="profile-workout" key={template.id} onClick={() => onEdit(template)}><span className="profile-workout-index">{String(index + 1).padStart(2, "0")}</span><span className="profile-workout-copy"><span>{template.workoutType || "Lift"} · Session {index + 1}</span><strong>{template.name}</strong><small>{template.workoutType === "Run" ? (template.targetDistanceMiles ? `${template.targetDistanceMiles} miles planned` : "Run workout") : `${template.exercises.length} ${template.exercises.length === 1 ? "exercise" : "exercises"}`}</small></span><span className="profile-chevron" aria-hidden="true">›</span></button>)}</div> : <div className="card profile-empty"><h3>Your library starts here</h3><p>Create your first Lift or Run workout.</p><button type="button" className="button" onClick={onCreate}>Create workout</button></div>}
  </section>;
}
