import express from "express";
import passport from "passport";

const router = express.Router();


router.get("/login", (req, res) => {
  res.render("login");
});

router.get(
  "/google/login",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  }),
);


router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/auth/login",
  }),
  (req, res) => {
    res.redirect("/dashboard");
  },
);

router.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) {
      next(new HttpError(err.message, 500));
    }
  });

  res.redirect("/")
});

export default router;
