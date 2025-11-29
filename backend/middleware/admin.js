const admin = (req, res, next) => {
  console.log("Admin middleware invoked. User:", req.user);
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ error: "Admin privileges required." });
  }
  next();
};

export default admin;