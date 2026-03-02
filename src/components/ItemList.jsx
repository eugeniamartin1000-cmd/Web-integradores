import React from 'react'
import Item from  './Item'
import '../assets/css/ItemList.css'

const ItemList = ({data}) => {
    return (
        <div className="product-card">
            {data.map((prod) => <Item key={prod.id} prod={prod} />)}
        </div>
    )
}

export default ItemList