const { faker } = require("@faker-js/faker");
const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // change if needed
  database: "recycling_system",
});

const skillsPool = [
  "Lean Manufacturing",
  "Waste Management",
  "Safety Compliance",
  "Team Leadership",
  "Automation",
  "Quality Control",
  "Six Sigma",
  "Environmental Compliance",
];

function randomSkills() {
  return faker.helpers.arrayElements(skillsPool, 3).join(", ");
}

for (let i = 0; i < 40; i++) {
  const name = faker.person.fullName();
  const experience = faker.number.int({ min: 1, max: 15 });
  const skills = randomSkills();

  connection.query(
    "INSERT INTO candidates (name, experience, skills) VALUES (?, ?, ?)",
    [name, experience, skills]
  );
}

console.log("40 candidates inserted");
connection.end();
