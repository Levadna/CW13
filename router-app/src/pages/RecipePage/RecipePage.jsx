import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router'
import { getRecipeById } from '../../api/recipesApi'
import { difficultyLabel } from '../../data/labels'

function RecipePage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [recipe, setRecipe] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        getRecipeById(id)
            .then(data => {
                setRecipe(data)
            })
            .catch(error => {
                setError(error.message)
            })
            .finally(() => {
                setLoading(false)
            })
    }, [id])

    if (loading) {
        return <p className="has-text-centered">Завантаження рецепта...</p>
    }

    if (error) {
        return <p className="has-text-danger has-text-centered">{error}</p>
    }

    return (
        <div>
            
        </div>
    )
}

export default RecipePage
