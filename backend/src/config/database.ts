import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGO_URI;
    if (!mongoURI) {
      throw new Error("MONGO_URI is not defined in environment variables");
    }

    // Connect to MongoDB
    await mongoose.connect(mongoURI, { dbName: "jobtracker" });
    console.log("Connected to MongoDB successfully");

    process.on("SIGINT", async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
  } catch (error) {
    console.error("Error connecting to the database:", error);
    process.exit(1);
  }
};

export const disconnectDB = async (): Promise<void> => {
  try {
    await mongoose.connection.close();
    console.log("Disconnected from MongoDB successfully");
  } catch (error) {
    console.error("Error disconnecting from the database:", error);
  }
};
