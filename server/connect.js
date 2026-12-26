const mongoose = require("mongoose");
require("dotenv").config();

const connecttomongoose = async () => {
  await mongoose.connect(process.env.databaseName, {
    dbName: "pgmanagement"
  });

  console.log("MongoDB Atlas connected successfully");
  console.log("Database:", mongoose.connection.name);
  console.log("Host:", mongoose.connection.host);
};
 
module.exports = { connecttomongoose };
// const mongoose = require("mongoose")

// async function connecttomongoose() {
//     return mongoose.connect("mongodb+srv://mulipritam358_db_user:SlYIy7ier3IeFLLm@cluster0.ujowygf.mongodb.net")
//     // return mongoose.connect("mongodb://localhost:27017/pgmanagement")
// }

// module.exports = {connecttomongoose}  