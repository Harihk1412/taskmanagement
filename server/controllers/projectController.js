const Project = require('../models/Project');
const User = require('../models/User');

// 1. Create Project
exports.createProject = async (req, res) => {
  try {
    const { name, description } = req.body;
    const project = new Project({
      name,
      description,
      admin: req.user.id,
      members: [req.user.id]
    });
    await project.save();
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2. Get Projects
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ members: req.user.id }).populate('admin members', 'name email');
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3. Add Member
exports.addMember = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ msg: 'User not found' });

    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ msg: 'Project not found' });

    if (project.members.includes(user._id)) {
      return res.status(400).json({ msg: 'User already in project' });
    }

    project.members.push(user._id);
    await project.save();
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 4. Remove Member
exports.removeMember = async (req, res) => {
  try {
    const { userId } = req.body;
    const project = await Project.findById(req.params.id);
    
    project.members = project.members.filter(m => m.toString() !== userId);
    await project.save();
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};