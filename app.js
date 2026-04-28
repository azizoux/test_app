import { data } from "./data.js";
import express from "express";

const app = express();
//console.log(data);

// point d'entrer par defaut
app.get("/", (req, res) => {
  res.json({ succes: true, message: "API fonctionne..." });
});

//point d'entrer pour lister toutes les taches
app.get("/tasks", (req, res) => {
  res.json({ succes: true, data: data });
});

app.post("/tasks/toggleCompleted/:id", (req, res) => {
  const { id } = req.params;
  res.json({ succes: true, id: id });
});

app.listen(3000, () => {
  console.log("Server running");
});
