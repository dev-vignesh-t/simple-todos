// Write your code here
import './index.css'

const TodoItem = props => {
  const {todoLists, deleteList} = props
  const {title, id} = todoLists
  const onDelete = () => {
    deleteList(id)
  }

  return (
    <li className="list-items">
      <p className="list-title"> {title} </p>
      <button className="button" type="button" onClick={onDelete}>
        Delete
      </button>{' '}
    </li>
  )
}

export default TodoItem
