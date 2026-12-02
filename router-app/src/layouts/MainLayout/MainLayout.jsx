import { NavLink, Outlet } from 'react-router'
import './MainLayout.css'

function MainLayout() {
    const navClass = ({ isActive }) =>
        isActive ? 'navbar-item is-active' : 'navbar-item'

    return (
        <>
            <nav className="navbar is-primary" aria-label="Головне меню">
                <div className="container">
                    <div className="navbar-brand">
                        <NavLink to="/" className="navbar-item">
                            Книга рецептів
                        </NavLink>
                    </div>

                    <div className="navbar-menu is-active">
                        <div className="navbar-start">
                            <NavLink to="/" className={navClass}>
                                Головна
                            </NavLink>
                            <NavLink to="/recipes" className={navClass}>
                                Рецепти
                            </NavLink>
                            <NavLink to="/about" className={navClass}>
                                Про проєкт
                            </NavLink>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="section">
                <div className="container">
                    <Outlet />
                </div>
            </main>
            <footer className="footer">
                <div className="content has-text-centered">
                    <p>Книга рецептів</p>
                </div>
            </footer>
        </>
    )
}

export default MainLayout
