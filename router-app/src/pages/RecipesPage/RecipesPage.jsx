import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getRecipes } from '../../api/recipesApi'
import { difficultyLabel } from '../../data/labels'

function RecipesPage() {
    const [recipes, setRecipes] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        getRecipes()
            .then(data => {
                setRecipes(data.recipes)
            })
            .catch(error => {
                setError(error.message)
            })
            .finally(() => {
                setLoading(false)
            })
    }, [])

    if (loading) {
        return <p className="has-text-centered">Завантаження рецептів...</p>
    }

    if (error) {
        return <p className="has-text-danger has-text-centered">{error}</p>
    }

    return (
        <div>
            <h1 className="title">Наші рецепти</h1>

            <div className="columns is-multiline">
                {recipes.map(recipe => (
                    <div className="column is-one-third" key={recipe.id}>
                        <div className="card recipe-card">
                            <div className="card-image">
                                <figure className="image">
                                    <img src={recipe.image} alt={recipe.name} />
                                </figure>
                            </div>

                            <div className="card-content">
                                <p className="title is-5">{recipe.name}</p>
                                <p>Кухня: {recipe.cuisine}</p>
                                <p>Складність: {difficultyLabel(recipe.difficulty)}</p>
                                <p>Рейтинг: {recipe.rating} stars</p>
                                <p>
                                    Час: {recipe.prepTimeMinutes + recipe.cookTimeMinutes} хв
                                </p>

                                <Link
                                    to={`/recipes/${recipe.id}`}
                                    className="button is-primary mt-3"
                                >
                                    Детальніше
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default RecipesPage
