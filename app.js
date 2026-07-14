const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb+srv://hiran:hiranjoy@cluster0.1gcdg16.mongodb.net/teamDB")
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((error) => {
    console.log(error);
  });

const Team = mongoose.model(
  "Teams",
  new mongoose.Schema({
    teamId: String,
    teamName: String,
    teamLeaderName: String,
    leaderEmail: String,
    leaderPhone: String,
    collegeName: String,
    numberOfMembers: String,
    projectTitle: String,
    problemStatementTrack: String,
    technologyStack: String,
    mentorName: String,
    registrationDate: String,
    tableStationNumber: String,
  })
);

app.get("/test", (req, res) => {
  res.send("Hello");
});

app.post("/add_team", async (req, res) => {
  await Team.create(req.body);
  res.json({ status: "success" });
});

app.get("/view_team", async (req, res) => {
  const teams = await Team.find();
  res.json(teams);
});

app.listen(3000, () => {
  console.log("Server started");
});