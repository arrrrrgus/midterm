import CreateNoteList from '../components/CreateNoteList';
import Header from '../components/Header';
import NoteList from '../components/NoteList';
import Search from '../components/Search';

export default function HomeRoute() {
  return (
    <div>
      <div>
        <Header />
        <CreateNoteList />
        <Search />
        <NoteList />
      </div>
    </div>
  );
}
