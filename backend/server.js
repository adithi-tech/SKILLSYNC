const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser"); 

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Test route 
app.get("/", (req, res) =>{
    res.send("SkillSync Backend Running");
});

//Analyze skills route
app.post("/analyze",(req, res) => {
    const { userSkills, jobSkills } = req.body;
    const missingSkills = jobSkills.filter(skill => !userSkills.includes(skill));

res.json({
    success: true,
    missingSkills,
    message: "Skill gap analyzed successfully"
});
});

// Start server 
app.listen(PORT, () => {
   console.log(`Server running at http://localhost:${PORT}`);
});
