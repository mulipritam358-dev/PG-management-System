require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const { JWT_SECRET } = require("./config");
const { connecttomongoose } = require("./connect");
const { constants } = require("../CommonPart/constant");

const userCreateRoute = require("./Route/userCreateRoute");
const bedRoutes = require("./Route/bedRoutes/bedRoutes");
const seedRooms = require("./Route/seedRooms.js/seedRooms");

const app = express();

const PORT = Number(process.env.PORT || constants.PORT || 8081);

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      process.env.FRONTEND_URL
    ].filter(Boolean),
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "SSR"));

app.use("/api", userCreateRoute);
app.use("/api/admin", bedRoutes);

app.get("/", (req, res) => res.render("fileUpload"));

app.get("/health", (req, res) => {
  res.status(200).json({
    message: "PG Management API is running"
  });
});

async function startServer() {
  try {
    if (!JWT_SECRET) {
      throw new Error("JWT_SECRET is missing");
    }

    await connecttomongoose();
    await seedRooms();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server initialization failed:", error);
    process.exit(1);
  }
}

startServer();
// const express = require("express");
// const cors = require("cors");
// const path = require("path");
// const { JWT_SECRET } = require("./config");
// const { connecttomongoose } = require("./connect");
// const { constants } = require("../CommonPart/constant");
// const userCreateRoute = require("./Route/userCreateRoute");
// const bedRoutes = require("./Route/bedRoutes/bedRoutes");
// const seedRooms = require("./Route/seedRooms.js/seedRooms");
// const app = express();
// const dotenv = require("dotenv").config();

// app.use(
//   cors({
//     origin: "http://localhost:3000",
//     methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
//     credentials: true,
//   })
// );

// app.use(express.json())

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "SSR"));

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// app.use("/api", userCreateRoute);
// app.use("/api/admin", bedRoutes);
// // app.use("/admin", bedRoutes)

// app.get("/", (req, res) => res.render("fileUpload"));

// async function startServer() {
//   try {
//     if (!JWT_SECRET) {
//       throw new Error("JWT_SECRET is missing from server/.env");
//     }
//     await connecttomongoose();
//     await seedRooms();
//     app.listen(constants.PORT, () =>
//       console.log(`server connected ${constants.PORT}`),
//     );
//   } catch (error) {
//     console.error("Failed to connect to MongoDB or initialize rooms:", error);
//     process.exitCode = 1;
//   }
// } 

// startServer();