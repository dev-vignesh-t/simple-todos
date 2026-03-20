import {Component} from 'react'
import TodoItem from '../TodoItem'
import './index.css'

const initialTodosList = [
  {
    id: 1,
    title: 'Book the ticket for today evening',
  },
  {
    id: 2,
    title: 'Rent the movie for tomorrow movie night',
  },
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
  },
  {
    id: 4,
    title: 'Drop the parcel at Bloomingdale',
  },
  {
    id: 5,
    title: 'Order fruits on Big Basket',
  },
  {
    id: 6,
    title: 'Fix the production issue',
  },
  {
    id: 7,
    title: 'Confirm my slot for Saturday Night',
  },
  {
    id: 8,
    title: 'Get essentials for Sunday car wash',
  },
]

// Write your code here

class SimpleTodos extends Component {
  state = {
    simpleTodosList: initialTodosList,
  }

  deleteList = id => {
    const {simpleTodosList} = this.state
    const deleteTodo = simpleTodosList.filter(todo => todo.id !== id)
    this.setState({
      simpleTodosList: deleteTodo,
    })
  }

  render() {
    const {simpleTodosList} = this.state
    return (
      <div className="bg-container">
        <div className="card-container">
          <h1 className="heading"> Simple Todos</h1>
          <ul className="list-container">
            {simpleTodosList.map(eachTodo => (
              <TodoItem
                todoLists={eachTodo}
                key={eachTodo.id}
                deleteList={this.deleteList}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default SimpleTodos
