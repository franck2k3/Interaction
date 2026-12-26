
import express from "express"
import users from "./user.js"

const app = express()

app.get("/", (req, res) => {
  res.send("Server is running!")
})

// Récupérer tous les utilisateurs
app.get("/api/users", (req, res) => {
  res.json(users)
})

// Récupérer un seul utilisateur
app.get("/api/users/:id", (req, res) => {
  const id = Number(req.params.id)

  const user = users.find(u => u.id === id)

  if (!user) {
    return res.status(404).json({
      message: "Utilisateur introuvable"
    })
  }

  res.json(user)
})

app.listen(5000, () => {
  console.log("Server at http://localhost:5000")
})
