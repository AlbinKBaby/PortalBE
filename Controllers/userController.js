// Controllers/itemController.js
const Item = require("../Models/itemSchema");

// Add Item Controller
exports.addItem = async (req, res) => {
  try {
    console.log("📩 Data from frontend:", req.body);

    const { name, description, date, reporter, contact, status } = req.body; // ✅ use new names

    const newItem = new Item({
      name,
      description,
      date,
      reporter,
      contact,
      status,
    });

    await newItem.save();

    res.status(201).json(newItem);
  } catch (error) {
    console.error("❌ Error adding item:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// Get all items
exports.getItems = async (req, res) => {
  try {
    const items = await Item.find()
    res.status(200).json(items)
  } catch (error) {
    console.error("❌ Error fetching items:", error)
    res.status(500).json({ error: "Server error" })
  }
}

// ✅ Get item by ID
exports.editItems = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: "Error fetching item" });
  }
};

// ✅ Update item
exports.updateItems = async (req, res) => {
  try {
    const updated = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Item not found" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: "Error updating item" });
  }
};


  // delete item
  exports.deleteItem = async (req, res) => {
    try {
  
      const deleted = await Item.findByIdAndDelete(req.params.id)
      if (!deleted) {
        return res.status(404).json({ message: "Item not found" })
      }
      res.json({ message: "Item deleted successfully" })
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
}

