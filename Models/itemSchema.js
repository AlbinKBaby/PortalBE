// Models/itemSchema.js
const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
    name: { type: String, required: true },            // 👈 changed
    description: { type: String, required: true },
    date: { type: Date, required: true },
    reporter: { type: String, required: true },        // 👈 changed
    contact: { type: String, required: true },         // 👈 changed
    status: { type: String, enum: ["lost", "found"], required: true }
}, { timestamps: true });

const Item = mongoose.model("Item", itemSchema);
module.exports = Item;
