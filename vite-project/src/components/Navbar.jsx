import { useContext } from 'react';
import {Link} from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
function Navbar (){
    const {user, logout}=useContext(AuthContext);
    const {cart}=useContext(CartContext);
    return(
        <>
        <nav className ="flex justify-between items-center p-4 shadow-md bg-white"> 
        <h1 className="text-2xl font-bold">NovaCart</h1>
        <div className ="flex gap-4 items-center">
        <Link to="/" >Home </Link>
        <Link to="/products" >Products </Link>
        <Link to="/cart" >Cart ({cart.length}) </Link>
        {user ? (
            <>
            <span>Welcome, {user.name}</span>
            <button onClick={logout} className="bg-black text-white px-2 py-1 rounded">Logout</button>
            </>
        ) : (
            <>  
            <Link to="/login" >Login </Link>
            <Link to="/register" >Register </Link>
            </>
        )}

        </div>
        </nav>
        </>
    )
}
export default Navbar;