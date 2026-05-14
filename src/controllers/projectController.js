const { Project, Bid, User } = require('../models/index.js');

async function createProject(req, res) {
  try {
    const { title, description, techStack, estimatedBudget } = req.body;
    if (!title || !description || !techStack || estimatedBudget == null)
      return res.status(400).json({ error: 'title, description, techStack, and estimatedBudget are required' });

    const project = await Project.create({
      title, description, techStack, estimatedBudget,
      status: 'open',
      userId: req.user.id,
    });
    return res.status(201).json({ message: 'Project created', project });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function getOpenProjects(req, res) {
  try {
    const projects = await Project.findAll({
      where: { status: 'open' },
      include: [{ model: User, attributes: ['id', 'name', 'email'] }],
    });
    return res.json({ projects });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}


module.exports = { createProject, getOpenProjects };