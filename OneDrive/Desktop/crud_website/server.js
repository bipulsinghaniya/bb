// const express = require('express');
// const mongoose = require('mongoose');
// const app = express();
// const { Schema } = mongoose;

// app.use(express.json()); // parse JSON body

// const path = require("path");
// app.use(express.static(path.join(__dirname, "public"))); 

// // User Schema
// const userSchema = new Schema({
//   name: String,
//   age: Number,
//   city: String
// });

// // Collection
// const User = mongoose.model("collection_01", userSchema);




// // app.get("/", async(req, res) => {
// //     try{
// //         //   find all doucment
// //         const ans = await User.find({});
// //         res.send(ans);
// //     }catch(err){
// //                res.status(500).send("Error fetching data");
// //     }
// // });

// app.get("/api/users", async (req, res) => {
//     try {
//         const ans = await User.find({});
//         res.json(ans);  // send JSON
//     } catch(err) {
//         res.status(500).send("Error fetching data");
//     }
// });


// // POST create new user
// app.post("/", async (req, res) => {
//   try {
//     const newUser = new User(req.body);
//     await newUser.save();
//     res.send("User added successfully");
//   } catch (err) {
//     res.status(500).send("Error adding user: " + err);
//   }
// });


// // Connect to MongoDB and start server
// async function main() {
//   try {
//     await mongoose.connect("mongodb+srv://singhaniyabipul:Singhaniya08%40@coderarmy.mmbnibw.mongodb.net/todo_database");
//     console.log("✅ MongoDB connected");

//     app.listen(3000, () => console.log("🚀 Server running on port 3000"));
//   } catch (err) {
//     console.error("❌ MongoDB connection failed", err);
//   }
// }

// main();















const express = require('express');
const mongoose = require('mongoose');
const app = express();
const { Schema } = mongoose;
const path = require("path");

// Middleware
app.use(express.json()); 
app.use(express.static(path.join(__dirname, "public"))); 

// User Schema & Model
const userSchema = new Schema({
  name: String,
  age: Number,
  city: String
});

const User = mongoose.model("collection_01", userSchema);

// API Routes
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find({});
    console.log(users);
    res.json(users);
  } catch (err) {
    res.status(500).send("Error fetching data");
  }
});

app.post("/api/users", async (req, res) => {
  try {
    const newUser = new User(req.body);
    await newUser.save();
    res.json({ message: "User added successfully" });
  } catch (err) {
    res.status(500).send("Error adding user: " + err);
  }
});

// Optional: PUT, PATCH, DELETE by name (if needed)
app.put("/api/users/:name", async (req, res) => {
  try {
    const username = req.params.name;
    await User.updateOne({ name: username }, req.body);
    res.json({ message: "User updated successfully (PUT)" });
  } catch (err) {
    res.status(500).send("Error updating user: " + err);
  }
});

app.patch("/api/users/:name", async (req, res) => {
  try {
    const username = req.params.name;
    await User.updateOne({ name: username }, req.body);
    res.json({ message: "User updated successfully (PATCH)" });
  } catch (err) {
    res.status(500).send("Error updating user: " + err);
  }
});

app.delete("/api/users/:name", async (req, res) => {
  try {
    const username = req.params.name;
    const result = await User.deleteOne({ name: username });
    if (result.deletedCount === 0) return res.status(404).send("User not found");
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).send("Error deleting user: " + err);
  }
});

// Connect MongoDB and start server
async function main() {
  try {
    await mongoose.connect("mongodb+srv://singhaniyabipul:Singhaniya08%40@coderarmy.mmbnibw.mongodb.net/todo_database");
    console.log("✅ MongoDB connected");

    app.listen(3000, () => console.log("🚀 Server running on port 3000"));
  } catch (err) {
    console.error("❌ MongoDB connection failed", err);
  }
}

main();










