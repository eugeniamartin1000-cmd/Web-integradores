import '../assets/css/Navbar.css'

const Navbar = () => {
    return (
        <>
        <nav className='nav-container'>
            <img className='logo' src='/img/logo-brand.svg' alt='Logo Sophia'/>
            <div className='icon-container'>
                <img className='icon' src='/img/notifications.svg' alt='Notificaciones'/>
                <img className='icon' src='/img/user.svg' alt='Perfil'/>
            </div>
        </nav>
        </>
    )
}

export default Navbar