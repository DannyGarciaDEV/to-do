import Todo from '../models/Todo.js';

export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .lean();
    res.json(todos.map((t) => ({
      ...t,
      notes: t.notes != null ? String(t.notes) : '',
      dueDate: t.dueDate || null,
      completedAt: t.completedAt || null,
    })));
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to fetch todos.' });
  }
};

export const createTodo = async (req, res) => {
  try {
    const { title, dueDate, notes } = req.body;
    const trimmed = typeof title === 'string' ? title.trim() : '';
    if (!trimmed) {
      return res.status(400).json({ message: 'Title is required and cannot be empty.' });
    }
    const payload = { title: trimmed, userId: req.user.id, notes: typeof notes === 'string' ? String(notes).trim() : '' };
    if (dueDate !== undefined && dueDate !== null && dueDate !== '') {
      const d = new Date(dueDate);
      if (!isNaN(d.getTime())) payload.dueDate = d;
    }
    const todo = await Todo.create(payload);
    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to create todo.' });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findOne({ _id: id, userId: req.user.id });
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found.' });
    }
    if (req.body.title !== undefined) {
      const trimmed = typeof req.body.title === 'string' ? req.body.title.trim() : '';
      if (!trimmed) {
        return res.status(400).json({ message: 'Title cannot be empty.' });
      }
      todo.title = trimmed;
    }
    if (typeof req.body.completed === 'boolean') {
      todo.completed = req.body.completed;
      todo.completedAt = req.body.completed ? new Date() : null;
    }
    if (req.body.dueDate !== undefined) {
      if (req.body.dueDate === null || req.body.dueDate === '') {
        todo.dueDate = null;
      } else {
        const d = new Date(req.body.dueDate);
        if (!isNaN(d.getTime())) todo.dueDate = d;
      }
    }
    if (req.body.notes !== undefined) todo.notes = typeof req.body.notes === 'string' ? String(req.body.notes).trim() : '';
    if (req.body.status !== undefined && ['backlog', 'in_progress', 'done'].includes(req.body.status)) todo.status = req.body.status;
    await todo.save();
    res.json(todo);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to update todo.' });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found.' });
    }
    res.json({ message: 'Todo deleted.' });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to delete todo.' });
  }
};
