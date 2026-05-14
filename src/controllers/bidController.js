const { Bid, Project } = require('../models/index.js');

async function placeBid(req, res) {
  try {
    const { projectId, bidAmount, message } = req.body;
    if (!projectId || bidAmount == null || !message)
      return res.status(400).json({ error: 'projectId, bidAmount, and message are required' });

    const project = await Project.findByPk(projectId);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    if (project.status !== 'open')
      return res.status(400).json({ error: 'Bids can only be placed on open projects' });

    const existing = await Bid.findOne({ where: { projectId, developerId: req.user.id } });
    if (existing) return res.status(409).json({ error: 'You have already placed a bid on this project' });

    const bid = await Bid.create({ projectId, developerId: req.user.id, bidAmount, message });
    return res.status(201).json({ message: 'Bid placed successfully', bid });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = { placeBid };