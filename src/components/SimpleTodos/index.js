import {Component} from 'react'
import TodoItem from '../TodoItem'

import './index.css'

const initialTodosList = [
  {id: 1, title: 'Book the ticket for today evening', isCompleted: false},
  {id: 2, title: 'Rent the movie for tomorrow movie night', isCompleted: false},
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
    isCompleted: false,
  },
  {id: 4, title: 'Drop the parcel at Bloomingdale', isCompleted: false},
  {id: 5, title: 'Order fruits on Big Basket', isCompleted: false},
  {id: 6, title: 'Fix the production issue', isCompleted: false},
  {id: 7, title: 'Confirm my slot for Saturday Night', isCompleted: false},
  {id: 8, title: 'Get essentials for Sunday car wash', isCompleted: false},
]

class SimpleTodos extends Component {
  state = {
    todosList: initialTodosList,
    inputValue: '',
  }

  onChangeInput = event => {
    this.setState({inputValue: event.target.value})
  }

  addTodo = () => {
    const {inputValue, todosList} = this.state

    if (inputValue.trim() === '') {
      return
    }

    const parts = inputValue.trim().split(' ')
    const lastPart = parts[parts.length - 1]

    const updatedTodos = [...todosList]

    if (!Number.isNaN(Number(lastPart))) {
      const count = Number(lastPart)
      const title = parts.slice(0, parts.length - 1).join(' ')

      for (let i = 0; i < count; i += 1) {
        updatedTodos.push({
          id: Date.now() + i,
          title,
          isCompleted: false,
        })
      }
    } else {
      updatedTodos.push({
        id: Date.now(),
        title: inputValue,
        isCompleted: false,
      })
    }

    this.setState({
      todosList: updatedTodos,
      inputValue: '',
    })
  }

  deleteTodo = id => {
    const {todosList} = this.state

    this.setState({
      todosList: todosList.filter(each => each.id !== id),
    })
  }

  updateTodo = (id, updatedTitle) => {
    const {todosList} = this.state

    this.setState({
      todosList: todosList.map(each =>
        each.id === id ? {...each, title: updatedTitle} : each,
      ),
    })
  }

  toggleComplete = id => {
    const {todosList} = this.state

    this.setState({
      todosList: todosList.map(each =>
        each.id === id ? {...each, isCompleted: !each.isCompleted} : each,
      ),
    })
  }

  render() {
    const {todosList, inputValue} = this.state

    return (
      <div className="simple-todos-container">
        <div className="todos-card">
          <h1 className="heading">Simple Todos</h1>

          <div className="input-container">
            <input
              type="text"
              placeholder="Enter Todo"
              value={inputValue}
              onChange={this.onChangeInput}
              className="todo-input"
            />

            <button type="button" className="add-button" onClick={this.addTodo}>
              Add
            </button>
          </div>

          <ul className="todos-list">
            {todosList.map(eachTodo => (
              <TodoItem
                key={eachTodo.id}
                todoDetails={eachTodo}
                deleteTodo={this.deleteTodo}
                updateTodo={this.updateTodo}
                toggleComplete={this.toggleComplete}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default SimpleTodos
