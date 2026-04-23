import {useState, useEffect} from 'react'
import ItemGroup from './ItemGroup'
function ToDoApp() {
  const [items, setItems] = useState({})
  const [newItem, setNewItem] = useState('')
  const [id, setId] = useState(1)
  const addItem = () => {
    if (!newItem.trim()) {
      return
    }
    console.log('item ',newItem)
    setItems(prevItems => {
      return {...prevItems, [id]:newItem}
    })
    setId(prevId => prevId + 1)
    setNewItem('')
  }

  useEffect(()=> {
    console.log('side effect ',items)
  }, [items])

  const alterText = (event) => {
    console.log('event.target.value ',event.target.value)
    setNewItem(event.target.value)
  }

  return (
    <>
      <input value={newItem} onChange={alterText} />
      <button onClick={addItem}>Add Button</button>
      <ItemGroup items={items}></ItemGroup>
    </>
  )
}

export default ToDoApp
