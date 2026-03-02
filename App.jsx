import { Provider } from 'react-redux';
import { store } from './store';
import TaskForm from './TaskForm';
import TaskFilter from './TaskFilter';
import TaskList from './TaskList';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <h1>Task Management Dashboard</h1>
        <TaskForm />
        <TaskFilter />
        <TaskList />
      </div>
    </Provider>
  );
}

export default App;
