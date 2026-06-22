import React from 'react'

const List = () => {
    const items = [
        {
            id: 1,
            name: "Yug",
            age: 20
        },
        {
            id: 2,
            name: "Priyank",
            age: 19
        }
    ]
  return (
    <>
        {
            items.map((item,index) => (
                <div key={index}>
                    {item.name}-{item.age}
                </div>
            ))
        }
    </>
  )
}

export default List
