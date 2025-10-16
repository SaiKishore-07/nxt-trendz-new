import { Link, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import './Header.css'




const Header = () => {

    const navigate = useNavigate()

    const onClickLogout = () => {
        Cookies.remove('jwt_token');
        navigate('/login', { replace: true })
    }

    return (
        <nav className='nav-header'>
            <div className='nav-content'>
                <div className='navbar-mobile-logo-container'>
                    <Link to='/'>
                        <img className="website-logo"
                            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
                            alt="website logo" />
                    </Link>
                    <button type='button' className='nav-mobile-logo' onClick={onClickLogout}>
                        <img
                            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-log-out-img.png"
                            alt="nav logout"
                            className="navbar-img"
                        />
                    </button>
                </div>

                <div className='navbar-large-container'>
                    <Link to='/'>
                        <img className="website-logo"
                            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
                            alt="website logo" />
                    </Link>
                    <ul className='nav-menu'>
                        <li className='nav-menu-list'>
                            <Link to="/" className='nav-link'>
                                Home
                            </Link>
                        </li>

                        <li className='nav-menu-list'>
                            <Link to="/" className='nav-link'>
                                Products
                            </Link>
                        </li>

                        <li className='nav-menu-list'>
                            <Link to="/" className='nav-link'>
                                Cart
                            </Link>
                        </li>

                        <li className='nav-menu-list'>
                            <Link to="/" className='nav-link'>
                                Wishlist
                            </Link>
                        </li>
                    </ul>
                    <button type='button' className='logout-destokp-btn' onClick={onClickLogout}>
                        Logout
                    </button>
                </div>
            </div>

            <div className='nav-menu-mobile'>
                <ul className='nav-menu-list-mobile'>
                    <li className='nav-menu-item-mobile'>
                        <Link to="/" className='nav-link'>
                            <img
                                src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-home-icon.png"
                                alt="nav home"
                                className="navbar-img"
                            />
                        </Link>
                    </li>

                    <li className='nav-menu-item-mobile'>
                        <Link to="/products" className='nav-link'>
                            <img src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-products-icon.png"
                                alt="nav products"
                                className="navbar-img" />
                        </Link>
                    </li>

                    <li className='nav-menu-item-mobile'>
                        <Link to='/cart' className='nav-link'>
                            <img
                                src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-cart-icon.png"
                                alt="nav cart"
                                className="navbar-img"
                            />
                        </Link>
                    </li>

                    <li className='nav-menu-item-mobile'>
                        <Link to='/wishlist' className='nav-link'>
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/535/535234.png"
                                alt="nav wishlist"
                                className="navbar-img"
                            />
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    )
}

export default Header
