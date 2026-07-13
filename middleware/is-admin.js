const isAdmin = (req, res, next) => {
  if (!req.session.user || !req.session.user.isAdmin) {
    return res.redirect('/homepage')
  }

  next()
};

module.exports = isAdmin;
