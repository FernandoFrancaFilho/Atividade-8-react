import { connect } from 'react-redux'
import Footer from '../components/Footer'
import { clearCompleted, undoDelete } from '../actions'

const mapStateToProps = state => ({
  activeCount: state.todos.todos.filter(t => !t.completed).length,
  completedCount: state.todos.todos.filter(t => t.completed).length,
  hasDeleted: !!state.todos.lastDeleted
})

const mapDispatchToProps = {
  onClearCompleted: clearCompleted,
  onUndoDelete: undoDelete
}

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(Footer)