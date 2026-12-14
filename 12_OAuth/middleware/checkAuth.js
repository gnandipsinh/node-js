
const checkAuth = (req, res, next) => {
  try {
    if (!req.isAuthenticated()) {
      return res.redirect("/auth/login");
    }

    next();
  } catch (error) {
    next(error);
  }
};

export default checkAuth;
1