import '../assets/css/Item.css'
import React from 'react'
import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import ItemCount from './ItemCount'


const Item = ({prod}) => {
    return (
        <Card className='item-card'>
            <Link to={`/item/${prod.id}`} />
            <div>
            <Card.Img className="product-img" variant="top" src={prod.img}/>
            <Card.Body className='card-body'> 
                <Card.Title className='description'>{prod.description}</Card.Title>
                <Card.Title className='product-name'>{prod.name}</Card.Title>
                <Card.Text className="price">${prod.price}</Card.Text>
                <Card.Text className="iva">sin IVA</Card.Text>
                <ItemCount className="item-count"></ItemCount>
                <Card.Text className="stock">En stock - Listo para enviar en 72 hs</Card.Text>
            </Card.Body>
            </div>
        </Card>
    )
}

export default Item