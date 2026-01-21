export const requireCoach = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Non authentifié" });
  }

  if (req.user.role !== "coach") {
    return res.status(403).json({ message: "Accès réservé aux coachs" });
  }

  next();
};
