import {Component} from 'react'

import './index.css'

class TodoItem extends Component {
  state = {
    isEditing: false,
    editText: '',
  }

  onClickDelete = () => {
    const {todoDetails, deleteTodo} = this.props
    deleteTodo(todoDetails.id)
  }

  onClickEdit = () => {
    const {todoDetails} = this.props

    this.setState({
      isEditing: true,
      editText: todoDetails.title,
    })
  }

  onChangeEditText = event => {
    this.setState({
      editText: event.target.value,
    })
  }

  onClickSave = () => {
    const {todoDetails, updateTodo} = this.props
    const {editText} = this.state

    updateTodo(todoDetails.id, editText)

    this.setState({
      isEditing: false,
    })
  }

  onToggleComplete = () => {
    const {todoDetails, toggleComplete} = this.props

    toggleComplete(todoDetails.id)
  }

  render() {
    const {todoDetails} = this.props
    const {isEditing, editText} = this.state

    const {title, isCompleted} = todoDetails

    return (
      <li className="todo-item">
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={this.onToggleComplete}
        />

        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={this.onChangeEditText}
            className="edit-input"
          />
        ) : (
          <p className={isCompleted ? 'completed' : 'todo-title'}>{title}</p>
        )}

        <div className="button-container">
          {isEditing ? (
            <button
              type="button"
              className="save-button"
              onClick={this.onClickSave}
            >
              Save
            </button>
          ) : (
            <button
              type="button"
              className="edit-button"
              onClick={this.onClickEdit}
            >
              Edit
            </button>
          )}

          <button
            type="button"
            className="delete-button"
            onClick={this.onClickDelete}
          >
            Delete
          </button>
        </div>
      </li>
    )
  }
}

export default TodoItem
