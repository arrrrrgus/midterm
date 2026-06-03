import { NavLink } from 'react-router';

export default function CreateNoteList() {
  return (
    <div>
      <div className="flex justify-between items-center bg rounded-xl px-3 py-1.5 m-2">
        <div>
          <p>Token CRUD example</p>
          <h2>Notes</h2>
          <p>Search, create, update, and delete notes.</p>
        </div>
        <div>
          <NavLink to="/note/create">Create note</NavLink>
        </div>
      </div>
    </div>
  );
}
