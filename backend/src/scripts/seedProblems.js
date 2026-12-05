const dns = require("node:dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);
require("dotenv").config();
const mongoose = require("mongoose");
const main = require("../config/db");
const Problem = require("../models/problem");
const User = require("../models/user");
const problems = require("./problemsData");

async function seedProblems() {
  try {
    await main();
    console.log("Connected to MongoDB");

    // Find an admin user first; fall back to any existing user
    let creator = await User.findOne({ role: "admin" });
    if (!creator) {
      creator = await User.findOne({});
    }
    if (!creator) {
      throw new Error(
        "No user found in database. Register at least one user before running the seeder."
      );
    }

    const operations = problems.map((problem) => ({
      updateOne: {
        filter: { title: problem.title },
        update: {
          $set: {
            ...problem,
            problemCreator: creator._id,
          },
        },
        upsert: true,
      },
    }));

    const result = await Problem.bulkWrite(operations);
    console.log(
      `Seed complete! Inserted: ${result.upsertedCount}, Updated: ${result.modifiedCount}, Matched: ${result.matchedCount}`
    );
  } catch (err) {
    console.error("Seeding failed:", err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
    console.log("MongoDB connection closed.");
  }
}

seedProblems();
