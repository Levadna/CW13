import { Link } from 'react-router'

function HomePage() {
    return (
        <div className="has-text-centered">
            <h1 className="title is-2">
                Книгa рецептів
            </h1>
            <p className="subtitle"> </p>
            <Link to="/recipes" className="button is-primary">
                Переглянути рецепти
            </Link>
        </div>
    )
}

export default HomePage
