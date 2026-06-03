import CreateNoteList from '../components/CreateNoteList';
import Header from '../components/Header';
import NoteList from '../components/NoteList';
import Search from '../components/Search';

export default function NotePage() {
  return (
    <div>
      <div>
        <div className="flex flex-col gap-4">
          <Header />
          <CreateNoteList />
          <Search />
          <NoteList />
        </div>
      </div>
    </div>
  );
}
