const Project = require('../models/Project');

exports.getProjects = async (req, res, next) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    next(err);
  }
};

exports.createProject = async (req, res, next) => {
  try {
    const { title, description, location } = req.body;
    const project = new Project({ title, description, location });
    await project.save();
    res.status(201).json(project);
  } catch (err) {
    next(err);
  }
};
