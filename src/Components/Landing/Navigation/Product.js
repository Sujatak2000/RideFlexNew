import React from 'react'
import { useLocation } from 'react-router-dom'

function Product() {
    const Categoryloc = useLocation()
    // console.log(Categoryloc)
    // console.log(Categoryloc.state.id)
    // console.log(Categoryloc.state.category)
    const a=Categoryloc.state.category



    const product = [
        { id: 1, category: 'Grocery', item: 'Oil' },
        { id: 2, category: 'Grocery', item: 'Dal' },
        { id: 3, category: 'Grocery', item: 'Rice' },
        { id: 4, category: 'Fruits', item: 'Apple' },
        { id: 5, category: 'Fruits', item: 'Orange' },
        { id: 6, category: 'Fruits', item: 'Banana' },
        { id: 7, category: 'Fruits', item: 'Grapes' },
        { id: 8, category: 'Drink', item: 'Milkshake' },
        { id: 9, category: 'Drink', item: 'Colddrink' },
        { id: 10, category: 'Drink', item: 'Fanta' },
    ]
 const filterItem=product.filter(i=>(i.category===a))
 console.log(filterItem)
 
    return (
        <div>
            {filterItem.map(i => (
                <div style={{ border: '2px solid red', height: '150px', width: '250px' }}>
                    <h1>{i.id}</h1>
                    <h4>{i.category}</h4>
                    <h4>{i.item}</h4>
                    {/* <button onClick={() => selcat(i)}>Select</button> */}
                </div>
            ))}
        </div>
    )
}

export default Product