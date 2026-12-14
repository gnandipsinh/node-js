import "dotenv/config";

import express from "express";
import session from "express-session";

import connectDB from "./config/DB.js";
import passport from "./config/passport.js";

import authRoutes from "./routes/authRoutes.js";
import checkAuth from "./middleware/checkAuth.js";
import HttpError from "./middleware/httpError.js";

const app = express();


app.set("view engine", "ejs");


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      maxAge: 24 * 60 * 60 * 1000,
      sameSite: "lax",
    },
  }),
);


app.use(passport.initialize());
app.use(passport.session());


app.use("/auth", authRoutes);


app.get("/", (req, res) => {
  res.render("home");
});


app.get("/dashboard", checkAuth, (req, res) => {
    res.render("profile", {
        user: req.user
    });
});


app.get("/logout", (req, res, next) => {
  req.logout((error) => {
    if (error) {
      return next(error);
    }

    req.session.destroy((err) => {
      if (err) {
        return next(err);
      }

      res.clearCookie("connect.sid");
      res.redirect("/");
    });
  });
});


app.use((req, res, next) => {
  next(new HttpError("Requested route not found", 404));
});


app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || "Internal Server Error",
  });
});


const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    if (!process.env.SESSION_SECRET) {
      throw new Error("SESSION_SECRET is missing");
    }

    if (
      !process.env.CLIENT_ID ||
      !process.env.CLIENT_SECRET ||
      !process.env.CALLBACK_URL
    ) {
      throw new Error("Google OAuth environment variables are missing");
    }

    const connected = await connectDB();

    if (!connected) {
      throw new Error("Failed to connect MongoDB");
    }

    app.listen(PORT, () => {
      console.log(`Server running: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server Startup Error:", error.message);
    process.exit(1);
  }
};

startServer();
