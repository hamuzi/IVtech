const mongoose = require("mongoose");

/* Connect to the shared MongoDB database with Mongoose. */
function connectToDatabase() {
  const mongoUri =
    process.env.MONGODB_URI || "mongodb+srv://sahargabay11_db_user:mRVN8zQiXsJNXnif@ivoverflow.yjn6wl9.mongodb.net/";

  return mongoose
    .connect(mongoUri)
    .then(() => {
      console.log("Connected to MongoDB successfully.");
      return mongoose;
    })
    .catch((error) => {
      console.error("Failed to connect to MongoDB.", error);
      throw error;
    });
}

/* Close the shared MongoDB connection. */
function disconnectFromDatabase() {
  return mongoose
    .disconnect()
    .then(() => {
      console.log("Disconnected from MongoDB successfully.");
    })
    .catch((error) => {
      console.error("Failed to disconnect from MongoDB.", error);
      throw error;
    });
}

module.exports = {
  connectToDatabase,
  disconnectFromDatabase,
};
