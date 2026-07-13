const isSignedIn = require("../middleware/is-signed-in");
const Entry = require("../models/Entry");

const router = require("express").Router()

router.get('/new', isSignedIn, async (req, res) => {
    res.render('entry/create-entries.ejs')
})

router.get('/me', isSignedIn, async (req, res) => {
    const myEntries = await Entry.find({ owner: req.session.user._id })
    res.render('entry/my-entries.ejs', { entires: myEntries })
})

router.get('/:id', async (req, res) => {
    const entry = await Entry.findById(req.params.id)
    res.render('entry/edit-entries.ejs', { entry })
})

router.delete('/:id/delete', async (req, res) => {
    await Entry.findByIdAndDelete(req.params.id)
    res.redirect('/entries')
})

router.put('/:id', async (req, res) => {
    const { title, entryBody, isPublic } = req.body

    await Entry.findByIdAndUpdate(req.params.id, {
        title,
        entryBody,
        isPublic: Boolean(isPublic)
    })

    res.redirect('/entries/')
})

router.get('/', async (req, res) => {
    const entries = await Entry.find({ isPublic: true })
    res.render('entry/all-entries.ejs', { entries })
})



router.post('/', isSignedIn, async (req, res) => {
    let { title, entryBody, isPublic } = req.body
    isPublic = Boolean(req.body.isPublic)
    await Entry.create({
        title,
        isPublic,
        entryBody,
        owner: req.session.user._id
    })

    res.redirect('/entries/new')
})

module.exports = router;
