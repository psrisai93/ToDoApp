import './index.css'
function Item({content}) {
  return (
    <div className="item">
      <div>{content}</div>
      <button>delete</button>
      <button>edit</button>
    </div>
  )
}

export default Item