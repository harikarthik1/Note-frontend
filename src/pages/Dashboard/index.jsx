import { useEffect, useState } from "react";
import API from "../../api/axios";
import Navbar from "../../components/Navbar";
import NoteCard from "../../components/NoteCard";
import CreateNoteModal from "../../components/CreateNoteModal";
import "./index.css";

function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [openCreate, setOpenCreate] = useState(false);

  const fetchNotes = async () => {
    const res = await API.get("/notes");
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <>
      <Navbar />

      <div className="dashboard">

        <button
          className="create-btn"
          onClick={() => setOpenCreate(true)}
        >
          + New Note
        </button>

        <div className="notes-grid">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              refresh={fetchNotes}
            />
          ))}
        </div>
      </div>

      {openCreate && (
        <CreateNoteModal
          close={() => setOpenCreate(false)}
          refresh={fetchNotes}
        />
      )}
    </>
  );
}

export default Dashboard;