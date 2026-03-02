import { useSelector } from 'react-redux';
import TaskItem from './TaskItem';

export default function TaskList() {
  const { tasks, filter } = useSelector(state => state.tasks);
  const filteredTasks = tasks.filter(t => filter === 'all' || t.status === filter);

  return (
    <div className="task-list">
      {filteredTasks.length === 0 ? <p>No tasks</p> : filteredTasks.map(task => <TaskItem key={task.id} task={task} />)}
    </div>
  );
}