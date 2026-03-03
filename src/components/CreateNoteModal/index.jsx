import { useState } from "react";
import API from "../../api/axios";
import "./index.css";

function CreateNoteModal({ close, refresh }) {
  const [form, setForm] = useState({
    title: "",
    content: "",
  });

  const createNote = async () => {
    if (!form.title.trim()) {
      alert("Title required");
      return;
    }

    await API.post("/notes", form);
    refresh();
    close();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">

        <h2>Create Note</h2>

        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <textarea
          placeholder="Write your note..."
          value={form.content}
          onChange={(e) =>
            setForm({ ...form, content: e.target.value })
          }
        />

        <div className="modal-actions">
          <button onClick={createNote}>Save</button>
          <button onClick={close}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default CreateNoteModal;