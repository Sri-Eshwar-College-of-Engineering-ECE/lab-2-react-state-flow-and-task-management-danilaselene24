import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from './store';

export default function TaskFilter() {
  const dispatch = useDispatch();
  const filter = useSelector(state => state.tasks.filter);

  return (
    <div className="task-filter">
      {['all', 'pending', 'in-progress', 'completed'].map(f => (
        <button key={f} className={filter === f ? 'active' : ''} onClick={() => dispatch(setFilter(f))}>
          {f.charAt(0).toUpperCase() + f.slice(1).replace('-', ' ')}
        </button>
      ))}
    </div>
  );
}