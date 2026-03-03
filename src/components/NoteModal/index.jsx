import { useState } from "react";
import API from "../../api/axios";
import "./index.css";

function NoteModal({ note, close, refresh }) {
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({
    title: note.title,
    content: note.content,
  });

  const updateNote = async () => {
    await API.put(`/notes/${note.id}`, form);
    refresh();
    setEditMode(false);
  };

  const deleteNote = async () => {
    await API.delete(`/notes/${note.id}`);
    refresh();
    close();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">

        {/* VIEW MODE */}
        {!editMode ? (
          <>
            <h2>{note.title}</h2>
            <div
              className="modal-content"
              dangerouslySetInnerHTML={{ __html: note.content }}
            />

            <div className="modal-actions">
              <button onClick={() => setEditMode(true)}>Edit</button>
              <button className="delete-btn" onClick={deleteNote}>
                Delete
              </button>
              <button onClick={close}>Close</button>
            </div>
          </>
        ) : (
          <>
            <input
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />

            <textarea
              value={form.content}
              onChange={(e) =>
                setForm({ ...form, content: e.target.value })
              }
            />

            <div className="modal-actions">
              <button onClick={updateNote}>Save</button>
              <button onClick={() => setEditMode(false)}>
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default NoteModal;