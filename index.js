const express = require("express");
const path = require("path");
const app = express();

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/api/info", (req, res) => {
  res.json({
    name: "Your Name",
    title: "DevOps Engineer & Linux Enthusiast",
    email: "your.email@example.com",
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    skills: [
      "Linux", "Docker", "Kubernetes", "CI/CD",
      "Git", "GitHub Actions", "Terraform", "Ansible",
      "AWS", "GCP"
    ]
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});