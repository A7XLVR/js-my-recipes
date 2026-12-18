const router = require('express').Router()
const recipes = require('../../../data/recipes.json')

router.get('/',(req, res) => {
    const summary = recipes.map(({id, title, image, prepTime, difficulty }) => ({
        id,
        title,
        image,
        prepTime,
        difficulty
    }))
    res.send(summary)
})

router.post ('/recipe/add', (req, res) => {
    const newRecipe = {id: recipes.length + 1, ...req.body }
    recipes.push(newRecipe)
    res.send(newRecipe)
})

router.get('/recipe/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const found = recipes.find(recipe => recipe.id === id)
    res.send(found)
})

module.exports = router