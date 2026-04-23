import Item from './Item'
import React from 'react'
function ItemGroup({items}) {
  console.log('items in Group ',items)
  return (
    <>
    {Object.entries(items).map((item) => {
      console.log('item ',item[0],' ',item[1])
      return <Item key={item[0]} content={item[1]}/>
    })}
    
    </>
  )
}
export default React.memo(ItemGroup)