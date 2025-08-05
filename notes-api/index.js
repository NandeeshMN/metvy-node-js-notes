const express = require('express');
const taskRoutes = require('./routes/task'); // <- Make sure this matches the filename exactly

const app = express();
app.use(express.json());
app.use('/tasks', taskRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
