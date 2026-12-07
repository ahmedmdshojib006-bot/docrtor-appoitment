// F4: Slot generation page
import { useEffect, useState } from 'react';
import { api } from '../api.js';

export default function Slots() {
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [slots, setSlots] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/doctors').then((d) => {
      setDoctors(d);
      if (d.length) setDoctorId(d[0]._id);
    }).catch((e) => setError(e.message));
  }, []);

  async function show() {
    try {
      const data = await api(`/slots?doctorId=${doctorId}&date=${date}`);
      setSlots(data.slots);
      setError('');
    } catch (e) {
      setSlots(null);
      setError(e.message);
    }
  }

  return (
    <div>
      <h3>Available Slots</h3>
      <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)}>
        {doctors.map((d) => (
          <option key={d._id} value={d._id}>{d.name} ({d.specialty})</option>
        ))}
      </select>
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <button onClick={show}>Show slots</button>
      {error && <p className="error">{error}</p>}
      {slots && slots.length === 0 && <p>No slots on this day.</p>}
      <div>
        {slots && slots.map((s) => {
          const cls = s.status === 'booked' ? 'booked' : s.past ? 'past' : 'free';
          return (
            <span key={s.start} className={`slot ${cls}`}>
              {s.start}-{s.end} {s.status}{s.past && s.status === 'free' ? ' (past)' : ''}
            </span>
          );
        })}
      </div>
    </div>
  );
}
