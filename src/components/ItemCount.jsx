import { useState } from 'react'
import '../assets/css/ItemCount.css'

const ItemCount = ({stock, onAdd}) => {

const [count, setCount] = useState(0);

const sumItems = () => {
    if (count < stock) {
        setCount (count + 1)
    }
};

const substractItems = () => {
    if (count >0) {
        setCount (count - 1);
    }
};

const addToCart = () => {
    onAdd (count);
}

return (
    <div className='item-container'>
        <div className="item-count">
            <button className="btn-substact" onClick={substractItems} disabled={count === 0} ><img src="/img/minus.svg"/></button>
            <span className="counter">{count}</span>
            <button className="btn-add" onClick={sumItems} disabled={count === stock}><img src="/img/plus.svg"/></button>
        </div>
        <button className="btn-primary-addcart" onClick={addToCart} disabled={count === 0 }><img src="./img/addcart.svg"/></button>
    </div>
)
};

export default ItemCount;