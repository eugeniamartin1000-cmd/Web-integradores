import '../assets/css/WebNavigation.css'
import { NavLink } from "react-router-dom";

function WebNavigation() {
  return (
    <>
      <div className="navigation-sidebar">
        <div className="profile">
            <h2>Comercial</h2>
            <ul className="comercial">
                {/* SOPHIA SHOP */}
                <li className="seccion">
                    <NavLink to="/shop" className={({ isActive})=> isActive ? "active" : ""}>
                     <img className='icon-menu' src='/img/icon-sophiashop.svg' alt='Sophia Shop'/>
                     Sophia Shop
                    </NavLink>
                </li>
                {/* Mis Pedidos */}
                <li className="seccion">
                    <NavLink to="/orders" className={({ isActive})=> isActive ? "active" : ""}>
                     <img className='icon-menu' src='/img/icon-orders.svg' alt='Mis Pedidos'/>
                     Mis Pedidos
                    </NavLink>
                </li>
                {/* Marketing */}
                <li className="seccion">
                    <NavLink to="/marketing" className={({ isActive})=> isActive ? "active" : ""}>
                     <img className='icon-menu' src='/img/icon-marketing.svg' alt='Marketing'/>
                     Marketing
                    </NavLink>
                </li>
                {/* Soporte Comercial */}
                <li className="seccion">
                    <NavLink to="/support" className={({ isActive})=> isActive ? "active" : ""}>
                      <img className='icon-menu' src='/img/icon-comercialsupport.svg' alt='Soporte Comercial'/>
                      Soporte Comercial
                    </NavLink>
                </li>
            </ul>
        </div>
      </div>
    </>
  );
}

export default WebNavigation;


