import { jest } from "@jest/globals";
import bcrypt from "bcrypt";
import request from "supertest";

// Simple in-memory arrays so our tests run without connecting to MongoDB Atlas
const users = [];
const donations = [];
const tasks = [];

const makeId = () => Math.random().toString(16).slice(2).padEnd(24, "0").slice(0, 24);

// Tiny helper so chained calls like .populate().sort() resolve cleanly
const wrap = (val) => {
  const q = {
    select: () => q,
    populate: () => q,
    sort: () => q,
    skip: () => q,
    limit: () => q,
    then: (res, rej) => Promise.resolve(val).then(res, rej),
  };
  return q;
};

jest.unstable_mockModule("../model/User.js", () => ({
  USER_ROLES: ["Donor", "NGO", "Volunteer", "Admin"],
  default: {
    find: () => wrap([...users]),
    findOne: (f) => wrap(users.find((u) => u.email === f.email) || null),
    findById: (id) => wrap(users.find((u) => u._id === id) || null),
    create: async (doc) => {
      const item = { _id: makeId(), createdAt: new Date(), ...doc };
      users.push(item);
      return item;
    },
    findByIdAndUpdate: (id, data) => {
      const i = users.findIndex((u) => u._id === id);
      if (i === -1) return wrap(null);
      users[i] = { ...users[i], ...data };
      return wrap(users[i]);
    },
    findByIdAndDelete: (id) => {
      const i = users.findIndex((u) => u._id === id);
      return wrap(i === -1 ? null : users.splice(i, 1)[0]);
    },
  },
}));

jest.unstable_mockModule("../model/Donation.js", () => ({
  DONATION_CATEGORIES: ["Cooked Meals", "Bakery & Bread", "Fresh Produce", "Packaged Dry Goods"],
  DONATION_STATUSES: ["Available", "Reserved", "Pickup Scheduled", "Picked Up", "Delivered", "Expired", "Cancelled"],
  default: {
    find: () => wrap([...donations]),
    findById: (id) => wrap(donations.find((d) => d._id === id) || null),
    create: async (doc) => {
      const item = { _id: makeId(), createdAt: new Date(), ...doc };
      donations.push(item);
      return item;
    },
    findOneAndUpdate: (f, data) => {
      const i = donations.findIndex((d) => d._id === f._id && d.status === f.status);
      if (i === -1) return wrap(null);
      donations[i] = { ...donations[i], ...data };
      return wrap(donations[i]);
    },
    findByIdAndUpdate: (id, data) => {
      const i = donations.findIndex((d) => d._id === id);
      if (i === -1) return wrap(null);
      donations[i] = { ...donations[i], ...data };
      return wrap(donations[i]);
    },
    findByIdAndDelete: (id) => {
      const i = donations.findIndex((d) => d._id === id);
      return wrap(i === -1 ? null : donations.splice(i, 1)[0]);
    },
  },
}));

jest.unstable_mockModule("../model/Task.js", () => ({
  TASK_STATUSES: ["Pending", "In Progress", "Completed"],
  default: {
    find: () => wrap([...tasks]),
    findById: (id) => wrap(tasks.find((t) => t._id === id) || null),
    create: async (doc) => {
      const item = { _id: makeId(), createdAt: new Date(), ...doc };
      tasks.push(item);
      return item;
    },
    findByIdAndUpdate: (id, data) => {
      const i = tasks.findIndex((t) => t._id === id);
      if (i === -1) return wrap(null);
      tasks[i] = { ...tasks[i], ...data };
      return wrap(tasks[i]);
    },
    findByIdAndDelete: (id) => {
      const i = tasks.findIndex((t) => t._id === id);
      return wrap(i === -1 ? null : tasks.splice(i, 1)[0]);
    },
  },
}));

const { default: app } = await import("../app.js");

describe("Auth and CRUD API tests", () => {
  beforeEach(() => {
    users.length = 0;
    donations.length = 0;
    tasks.length = 0;
  });

  // 1. Auth flow: register, check /me, logout, login
  test("1. Auth routes register, login, check /me, and logout", async () => {
    const agent = request.agent(app);

    const reg = await agent.post("/api/auth/register").send({
      name: "Arjun",
      email: "arjun@example.com",
      password: "Password123",
      role: "Donor",
    });
    expect(reg.status).toBe(201);
    expect(reg.body.user.role).toBe("Donor");

    const me = await agent.get("/api/auth/me");
    expect(me.status).toBe(200);
    expect(me.body.user.email).toBe("arjun@example.com");

    await agent.post("/api/auth/logout");
    const afterLogout = await agent.get("/api/auth/me");
    expect(afterLogout.status).toBe(401);

    const login = await agent.post("/api/auth/login").send({
      email: "arjun@example.com",
      password: "Password123",
    });
    expect(login.status).toBe(200);
  });

  // 2. Donations CRUD + NGO reserve
  test("2. Donations CRUD lets a Donor create/edit/delete and an NGO reserve", async () => {
    const donor = request.agent(app);
    await donor.post("/api/auth/register").send({
      name: "Donor One",
      email: "donor@example.com",
      password: "Password123",
      role: "Donor",
    });

    const ngo = request.agent(app);
    await ngo.post("/api/auth/register").send({
      name: "Hope NGO",
      email: "ngo@example.com",
      password: "Password123",
      role: "NGO",
    });

    const created = await donor.post("/api/donations").send({
      foodItem: "Fresh Apples",
      category: "Fresh Produce",
      quantityKg: 10,
    });
    expect(created.status).toBe(201);

    const reserved = await ngo.post(`/api/donations/${created.body._id}/reserve`);
    expect(reserved.status).toBe(200);
    expect(reserved.body.status).toBe("Reserved");

    const updated = await donor.put(`/api/donations/${created.body._id}`).send({
      foodItem: "Fresh Apples",
      category: "Fresh Produce",
      quantityKg: 15,
    });
    expect(updated.status).toBe(200);
    expect(updated.body.quantityKg).toBe(15);

    const deleted = await donor.delete(`/api/donations/${created.body._id}`);
    expect(deleted.status).toBe(200);
  });

  // 3. Users CRUD (Admin only for write actions)
  test("3. Users CRUD lets Admin create, update, and delete users", async () => {
    const hash = await bcrypt.hash("AdminPass123", 10);
    users.push({
      _id: makeId(),
      name: "Admin",
      email: "admin@example.com",
      password: hash,
      role: "Admin",
    });

    const admin = request.agent(app);
    await admin.post("/api/auth/login").send({
      email: "admin@example.com",
      password: "AdminPass123",
    });

    const created = await admin.post("/api/users").send({
      name: "Ravi",
      email: "ravi@example.com",
      password: "Password123",
      role: "Volunteer",
    });
    expect(created.status).toBe(201);

    const updated = await admin.put(`/api/users/${created.body._id}`).send({
      name: "Ravi Kumar",
      role: "NGO",
    });
    expect(updated.status).toBe(200);
    expect(updated.body.role).toBe("NGO");

    const deleted = await admin.delete(`/api/users/${created.body._id}`);
    expect(deleted.status).toBe(200);
  });

  // 4. Tasks CRUD
  test("4. Tasks CRUD creates, completes, and deletes a pickup task", async () => {
    const donor = request.agent(app);
    await donor.post("/api/auth/register").send({
      name: "Donor Two",
      email: "donor2@example.com",
      password: "Password123",
      role: "Donor",
    });

    const created = await donor.post("/api/tasks").send({
      title: "Pick up bread crates",
      pickupLocation: "Main Street",
      status: "Pending",
    });
    expect(created.status).toBe(201);

    const completed = await donor.put(`/api/tasks/${created.body._id}`).send({
      status: "Completed",
    });
    expect(completed.status).toBe(200);
    expect(completed.body.status).toBe("Completed");

    const deleted = await donor.delete(`/api/tasks/${created.body._id}`);
    expect(deleted.status).toBe(200);
  });
});
