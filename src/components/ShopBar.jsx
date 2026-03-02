import { NavLink } from 'react-router-dom'
import '../assets/css/ShopBar.css'

function ShopBar() {
    return (
        <header className='shop-bar'>
            <div className='navbar-top'>
                <img src='/img/logo-sophiashop.svg' alt='Sophia Shop' className='logo-shop'/>
                <div className='search'>
                    <div className='container'>
                        <img src='/img/icon-search.svg' alt='buscar' className='search-icon' />
                        <input type='text' placeholder='Buscar...' className='search-input' />
                    </div>
                </div>
                <img src='/img/icon-cart.svg' alt='carrito de compras' className='cart' />
            </div>

            <div className='categories'>
                <NavLink to='/category/Todos' className={({ isActive })=> isActive ? "active" : "" }>Todos</NavLink>
                <NavLink to='/category/Servidores' className={({ isActive })=> isActive ? "active" : "" }>Servidores</NavLink>
                <NavLink to='/category/Repetidores' className={({ isActive })=> isActive ? "active" : "" }>Repetidores</NavLink>
                <NavLink to='/category/Controladoras' className={({ isActive })=> isActive ? "active" : "" }>Controladoras</NavLink>
                <NavLink to='/category/Smart-Led' className={({ isActive })=> isActive ? "active" : "" }>Smart Led</NavLink>
                <NavLink to='/category/Controladores-perisfericos' className={({ isActive })=> isActive ? "active" : "" }>Controladores Perisféricos</NavLink>
                <NavLink to='/category/Smart-Touch' className={({ isActive })=> isActive ? "active" : "" }>Smart Touch</NavLink>
                <NavLink to='/category/Modulos-Extensores' className={({ isActive })=> isActive ? "active" : "" }>Módulos Extensores</NavLink>
                <NavLink to='/category/Smart-Locks' className={({ isActive })=> isActive ? "active" : "" }>Smart Locks</NavLink>
                <NavLink to='/category/Smart-Roof' className={({ isActive })=> isActive ? "active" : "" }>Smart Roof</NavLink>
            </div>
        </header>
    )
}

export default ShopBar
