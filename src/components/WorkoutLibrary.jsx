import { useState } from "react";
import "./WorkoutLibrary.css";

const blankExercise = () => ({ editorId: crypto.randomUUID(), key: "", name: "", sets: 3, repMin: 8, repMax: 12, rest: 90, supersetGroup: "" });
const blankWorkout = () => ({ name: "", workoutType: "Lift", description: "", targetDistanceMiles: "", exercises: [blankExercise()] });

function WorkoutEditor({ workout, onChange, onSave, onDelete, busy }) {
  const changeExercise = (index, field, value) => onChange({ ...workout, exercises: workout.exercises.map((exercise, exerciseIndex) => exerciseIndex === index ? { ...exercise, [field]: value } : exercise) });
  return <form className="workout-editor" onSubmit={(event) => { event.preventDefault(); onSave(); }} onInvalid={(event) => { const details = event.target.closest("details"); if (details) details.open = true; }}>
    <label className="field">Workout name<input value={workout.name} onChange={(event) => onChange({ ...workout, name: event.target.value })} placeholder="e.g. Upper body or Easy run" required /></label>
    <label className="field">Workout type
      <select value={workout.workoutType || "Lift"} onChange={(event) => onChange({ ...workout, workoutType: event.target.value })}>
        <option value="Lift">Lift</option>
        <option value="Run">Run</option>
      </select>
    </label>
    {workout.workoutType === "Run" ? <label className="field">Planned distance (miles) <span className="library-optional">(optional)</span><input type="number" min="0.01" step="0.01" value={workout.targetDistanceMiles || ""} onChange={(event) => onChange({ ...workout, targetDistanceMiles: event.target.value })} placeholder="e.g. 3.1" /></label> : <><div className="library-exercises"><h3>Exercises</h3>{workout.exercises.map((exercise, index) => <details className="library-exercise" key={exercise.editorId || exercise.id} ref={(node) => { if (node && !node.dataset.initialized) { node.open = !exercise.name; node.dataset.initialized = "true"; } }}>
      <summary className="library-exercise-summary"><span className="library-exercise-summary-copy"><span>Exercise {index + 1}</span><strong>{exercise.name.trim() || "New exercise"}</strong><small>{exercise.sets} sets · {exercise.repMin}–{exercise.repMax} reps{exercise.supersetGroup ? ` · Superset ${exercise.supersetGroup}` : ""}</small></span><span className="library-exercise-chevron" aria-hidden="true">⌄</span></summary>
      <div className="library-exercise-fields">
      <input aria-label={`Exercise ${index + 1} name`} value={exercise.name} onChange={(event) => changeExercise(index, "name", event.target.value)} placeholder="Exercise name" required />
      <div className="library-numbers"><label>Sets<input type="number" min="1" value={exercise.sets} onChange={(event) => changeExercise(index, "sets", event.target.value)} /></label><label>Min reps<input type="number" min="1" value={exercise.repMin} onChange={(event) => changeExercise(index, "repMin", event.target.value)} /></label><label>Max reps<input type="number" min="1" value={exercise.repMax} onChange={(event) => changeExercise(index, "repMax", event.target.value)} /></label></div>
      <label className="library-rest">Rest (seconds)<input type="number" min="0" step="15" value={exercise.rest} onChange={(event) => changeExercise(index, "rest", event.target.value)} /></label>
      <label className="library-rest">Superset group <span className="library-optional">(optional; use the same label on both exercises)</span><input value={exercise.supersetGroup || ""} onChange={(event) => changeExercise(index, "supersetGroup", event.target.value)} placeholder="e.g. A" /></label>
      {workout.exercises.length > 1 && <button type="button" className="library-remove-exercise" onClick={() => onChange({ ...workout, exercises: workout.exercises.filter((_, exerciseIndex) => exerciseIndex !== index) })}>Remove exercise</button>}
      </div>
    </details>)}</div>
    <button type="button" className="library-add-exercise" onClick={() => onChange({ ...workout, exercises: [...workout.exercises, blankExercise()] })}>+ Add exercise</button></>}
    <div className="library-actions">{workout.id && <button type="button" className="button outline" disabled={busy} onClick={onDelete}>Delete workout</button>}<button type="submit" className="button" disabled={busy}>{busy ? "Saving…" : "Save workout"}</button></div>
  </form>;
}

function WorkoutLibrary({ template, onDirty, onSave, onDelete, onClose, busy }) {
  const [selected, setSelected] = useState(() => template ? { ...template, exercises: template.exercises.map((exercise) => ({ ...exercise })) } : blankWorkout());
  return <section className="page workout-editor-page">
    <button type="button" className="editor-back" onClick={onClose} disabled={busy}>← Profile</button>
    <header className="editor-header"><p className="eyebrow">Your workout library</p><h1 className="title">{selected.id ? "Edit workout" : "Create workout"}</h1><p className="subtle">{selected.id ? "Update the details for this session." : "Build a session that fits your routine."}</p></header>
    <div className="card editor-card"><WorkoutEditor workout={selected} onChange={(value) => { setSelected(value); onDirty(); }} onSave={() => onSave(selected)} onDelete={() => onDelete(selected)} busy={busy} /></div>
  </section>;
}

export default WorkoutLibrary;
