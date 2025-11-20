import React from 'react'
import { useNavigate } from 'react-router-dom'

function Category() {
    const categoryNavigate = useNavigate()


    const category = [
        { id: 1, category: 'Grocery' },
        { id: 2, category: 'Fruits' },
        { id: 3, category: 'Drink' },

    ]
    function selcat(val) {
        // alert('hii')
        // console.log(val)
        categoryNavigate('/product',{state:val})
    }
    return (
        <div>
            {category.map(i => (
                <div style={{ border: '2px solid red', height: '150px', width: '250px' }}>
                    <h1>{i.id}</h1>
                    <h4>{i.category}</h4>
                    <button onClick={() => selcat(i)}>Select</button>
                </div>
            ))}
        </div>
    )
}

export default Category