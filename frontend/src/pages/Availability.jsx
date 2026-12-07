// F3: Doctor availability page
import { useEffect, useState } from 'react';
import { api } from '../api.js';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function Availability() {
  const [blocks, setBlocks] = useState([]);
  const [weekday, setWeekday] = useState(0);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [error, setError] = useState('');

  async function load() {
    try {
      setBlocks(await api('/availability'));
      setError('');
    } catch (e) {
      setBlocks([]);
      setError(e.message);
    }
  }
  useEffect(() => { load(); }, []);

  async function add() {
    try {
      await api('/availability', {
        method: 'POST',
        body: JSON.stringify({ weekday, startTime, endTime }),
      });
      setError('');
      load();
    } catch (e) {
      setError(e.message);
    }
  }

  async function remove(id) {
    await api('/availability/' + id, { method: 'DELETE' });
    load();
  }

  return (
    <div>
      <h3>Doctor Availability</h3>
      <select value={weekday} onChange={(e) => setWeekday(Number(e.target.value))}>
        {DAYS.map((d, i) => <option key={i} value={i}>{d}</option>)}
      </select>
      <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
      {' to '}
      <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
      <button onClick={add}>Add</button>
      {error && <p className="error">{error}</p>}
      <table>
        <thead><tr><th>Day</th><th>Start</th><th>End</th><th></th></tr></thead>
        <tbody>
          {blocks.map((b) => (
            <tr key={b._id}>
              <td>{DAYS[b.weekday]}</td>
              <td>{b.startTime}</td>
              <td>{b.endTime}</td>
              <td><button onClick={() => remove(b._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
