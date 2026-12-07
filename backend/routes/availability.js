// F3: Doctor availability
const router = require('express').Router();
const mongoose = require('mongoose');
const Availability = require('../models/Availability');

const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

function onlyDoctor(req, res, next) {
  if (req.user.role !== 'doctor') {
    return res.status(403).json({ error: 'Only doctors can manage availability' });
  }
  next();
}

// Doctor-er nijer availability list
router.get('/', onlyDoctor, async (req, res, next) => {
  try {
    const rows = await Availability.find({ doctor: req.user._id }).sort({ weekday: 1, startTime: 1 });
    res.json(rows);
  } catch (e) { next(e); }
});

// Notun availability block add
router.post('/', onlyDoctor, async (req, res, next) => {
  try {
    const { weekday, startTime, endTime } = req.body;
    const day = Number(weekday);

    if (!Number.isInteger(day) || day < 0 || day > 6)
      return res.status(400).json({ error: 'Weekday must be 0 (Sunday) to 6 (Saturday)' });
    if (!TIME_RE.test(startTime || '') || !TIME_RE.test(endTime || ''))
      return res.status(400).json({ error: 'Time must be in HH:MM format' });
    if (startTime >= endTime)
      return res.status(400).json({ error: 'Start time must be before end time' });

    // Overlap check: same doctor, same day, newStart < oldEnd AND newEnd > oldStart
    const overlap = await Availability.findOne({
      doctor: req.user._id,
      weekday: day,
      startTime: { $lt: endTime },
      endTime: { $gt: startTime },
    });
    if (overlap)
      return res.status(409).json({ error: 'This block overlaps with an existing block on the same day' });

    const block = await Availability.create({ doctor: req.user._id, weekday: day, startTime, endTime });
    res.status(201).json(block);
  } catch (e) { next(e); }
});

// Block delete (nijer-ta-i)
router.delete('/:id', onlyDoctor, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ error: 'Invalid id' });
    const del = await Availability.findOneAndDelete({ _id: req.params.id, doctor: req.user._id });
    if (!del) return res.status(404).json({ error: 'Block not found' });
    res.json({ ok: true });
  } catch (e) { next(e); }
});

module.exports = router;
