// F4: Slot generation
const router = require('express').Router();
const mongoose = require('mongoose');
const User = require('../models/User');
const Availability = require('../models/Availability');
const Appointment = require('../models/Appointment');

const SLOT_MINUTES = 30;
const toMin = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const toHHMM = (m) =>
  String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');

// Doctor list (dropdown-er jonno)
router.get('/doctors', async (req, res, next) => {
  try {
    res.json(await User.find({ role: 'doctor' }).select('name specialty'));
  } catch (e) { next(e); }
});

// GET /api/slots?doctorId=<id>&date=2026-12-13
router.get('/slots', async (req, res, next) => {
  try {
    const { doctorId, date } = req.query;
    if (!mongoose.isValidObjectId(doctorId) || !/^\d{4}-\d{2}-\d{2}$/.test(date || ''))
      return res.status(400).json({ error: 'Valid doctorId and date (YYYY-MM-DD) are required' });

    const doctor = await User.findOne({ _id: doctorId, role: 'doctor' });
    if (!doctor) return res.status(404).json({ error: 'Doctor not found' });

    const weekday = new Date(date + 'T00:00:00').getDay(); // 0 = Sunday
    const blocks = await Availability.find({ doctor: doctorId, weekday }).sort({ startTime: 1 });

    // Oi din-er cancel-hoy-nai emon appointment gulo
    const appts = await Appointment.find({
      doctor: doctorId,
      startAt: { $regex: '^' + date },
      status: { $ne: 'cancelled' },
    });
    const booked = new Set(appts.map((a) => a.startAt.slice(11, 16)));

    const now = new Date();
    const slots = [];
    for (const b of blocks) {
      for (let m = toMin(b.startTime); m + SLOT_MINUTES <= toMin(b.endTime); m += SLOT_MINUTES) {
        const time = toHHMM(m);
        slots.push({
          start: time,
          end: toHHMM(m + SLOT_MINUTES),
          status: booked.has(time) ? 'booked' : 'free',
          past: new Date(`${date}T${time}:00`) <= now,
        });
      }
    }
    res.json({ doctorId, date, slots });
  } catch (e) { next(e); }
});

module.exports = router;
