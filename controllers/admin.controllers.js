const User = require("../models/user");
const router = require("express").Router()

router.get('/', async (req,res) => {
    const allUsers = await User.find({ isDeleted: false })
    res.render('admin/all-users.ejs', { users: allUsers })
})

router.post("/:id/toggle", async (req, res) => {
    const user = await User.findById(req.params.id)
    await User.findByIdAndUpdate(req.params.id, {
        isAdmin: !user.isAdmin
    })

    res.redirect('/admin')
})

router.delete('/:id/delete', async (req, res) => {
    await User.findByIdAndUpdate(req.params.id, { isDeleted: true })
    res.redirect('/admin')
})

module.exports = router;
