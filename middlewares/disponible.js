const disponible = (req, res, next) => {
  const date = new Date();
  const day = date.getDay();
  const hour = date.getHours();
  if (day > 0 && day <= 5 && hour >= 9 && hour < 17) {
    next();
  } else {
    //  res.status(503).send('<h1>🚧🚧🚧 Site en maintenance, veuillez revenir plus tard 🚧🚧🚧</h1>');
    res.render("erreur");
  }
};

module.exports = disponible;
