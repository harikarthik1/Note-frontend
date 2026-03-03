import { useState } from "react";
import NoteModal from "../NoteModal";
import "./index.css";

function NoteCard({ note, refresh }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="note-card" onClick={() => setOpen(true)}>
        <h3>{note.title}</h3>
      </div>

      {open && (
        <NoteModal
          note={note}
          close={() => setOpen(false)}
          refresh={refresh}
        />
      )}
    </>
  );
}

export default NoteCard;