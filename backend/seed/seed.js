import User from "../models/User.js";
import Task from "../models/Task.js";

const seedData = async () => {
  await User.deleteMany();
  await Task.deleteMany();

  const user1 = await User.create({
    email: "user1@example.com",
    password: "password123",
  });
  const user2 = await User.create({
    email: "user2@example.com",
    password: "password123",
  });

  const tasks = [
    { title: "Task 1", status: "pending", createdBy: user1._id },
    { title: "Task 2", status: "in-progress", createdBy: user1._id },
    { title: "Task 3", status: "completed", createdBy: user1._id },
    { title: "Task 4", status: "pending", createdBy: user2._id },
    { title: "Task 5", status: "in-progress", createdBy: user2._id },
    { title: "Task 6", status: "completed", createdBy: user2._id },
  ];

  await Task.insertMany(tasks);
  console.log("Seed completed with 2 users & 3 tasks each");
};

export default seedData;
