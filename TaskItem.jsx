import { useDispatch } from 'react-redux';
import { updateTaskStatus, deleteTask } from './store';

export default function TaskItem({ task }) {
  const dispatch = useDispatch();

  return (
    <div className={`task-item ${task.status}`}>
      <span>{task.text}</span>
      <div>
        <select value={task.status} onChange={(e) => dispatch(updateTaskStatus({ id: task.id, status: e.target.value }))}>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <button onClick={() => dispatch(deleteTask(task.id))}>Delete</button>
      </div>
    </div>
  );
}