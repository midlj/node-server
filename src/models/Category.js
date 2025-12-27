// ...existing code...
const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  parent: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', default: null },
  tags: [String],
});

module.exports = mongoose.model('Category', categorySchema);
// ...existing code...
