import { NavLink } from 'react-router';

export default function NoteList() {
  return (
    <div className="flex flex-row gap-4 px-3 py-1.5 w-screen">
      <div>
        <p>Note</p>
        <div>
          <NavLink to="/note/edit">Edit</NavLink>
          <button className="text-red-500">Delete</button>
        </div>
      </div>
      <div>
        <p>Note</p>
        <div>
          <NavLink>Edit</NavLink>
          <button className="text-red-500">Delete</button>
        </div>
      </div>
    </div>
  );
}
