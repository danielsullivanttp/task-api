const dbConnect = require('./db');
const User = require('./models/User');
const Task = require('./models/Task');

async function seed() {
  await dbConnect.sync({ force: true }); // wipe + rebuild — only ever in a seed script

  const danny = await User.create({
    name: "Danny S.",
    email: "daniel.sullivan.ttp@gmail.com",
    password: "rootplus4",
  });

  await Task.create({ title: "Develop Front-end", priority: 3, status: "todo", UserId: danny.id });
  await Task.create({ title: "Develpo Back-end", priority: 2, status: "doing", UserId: danny.id });
  await Task.create({ title: "connect Front-end to Back-end", priority: 1, status: "done", UserId: danny.id });

  console.log("Seeded!");
  await dbConnect.close();
}

seed();