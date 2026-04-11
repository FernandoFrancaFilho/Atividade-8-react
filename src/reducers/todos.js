import {
  ADD_TODO,
  DELETE_TODO,
  EDIT_TODO,
  COMPLETE_TODO,
  COMPLETE_ALL_TODOS,
  CLEAR_COMPLETED,
  UNDO_DELETE
} from '../constants/ActionTypes'

// ✅ Estado inicial correto
const initialState = {
  todos: [],
  lastDeleted: null
}

export default function todos(state = initialState, action) {
  switch (action.type) {

    case ADD_TODO:
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            id: state.todos.reduce((maxId, todo) => Math.max(todo.id, maxId), -1) + 1,
            completed: false,
            text: action.text
          }
        ]
      }

    case DELETE_TODO: {
      const deletedTodo = state.todos.find(todo => todo.id === action.id)

      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.id),
        lastDeleted: deletedTodo
      }
    }

    case EDIT_TODO:
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.id
            ? { ...todo, text: action.text }
            : todo
        )
      }

    case COMPLETE_TODO:
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.id
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      }

    case COMPLETE_ALL_TODOS: {
      const areAllMarked = state.todos.every(todo => todo.completed)

      return {
        ...state,
        todos: state.todos.map(todo => ({
          ...todo,
          completed: !areAllMarked
        }))
      }
    }

    case CLEAR_COMPLETED:
      return {
        ...state,
        todos: state.todos.filter(todo => !todo.completed)
      }

    case UNDO_DELETE:
      if (!state.lastDeleted) return state

      return {
        ...state,
        todos: [...state.todos, state.lastDeleted],
        lastDeleted: null
      }

    default:
      return state
  }
}