
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const userRoutes = require("./routes/users");
const leadRoutes = require("./routes/lead");
const companyRoutes = require("./routes/companys");
const taskRoutes = require("./routes/tasks");
const dashboardRoutes = require("./routes/dashboard");

const app = express();
const PORT = process.env.PORT || 8000;


app.use(cors()); 
app.use(express.json()); 


mongoose.connect("mongodb://127.0.0.1:27017/mern")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("DB Error:", err));




app.use("/api/users", userRoutes);      
app.use("/api/leads", leadRoutes);       
app.use("/api/companies", companyRoutes); 
app.use("/api/tasks", taskRoutes);       
app.use("/api/dashboard", dashboardRoutes); 


app.get("/", (req, res) => {
  res.send("Server Working");
});

app.get("/api/test", (req, res) => {
  res.json({ success: true, message: "API is working" });
});


app.listen(PORT, () => {
  console.log(`Server running on PORT ${PORT}`);
});
