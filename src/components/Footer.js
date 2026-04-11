import React from 'react'
import PropTypes from 'prop-types'
import FilterLink from '../containers/FilterLink'
import { SHOW_ALL, SHOW_COMPLETED, SHOW_ACTIVE } from '../constants/TodoFilters'

const FILTER_TITLES = {
  [SHOW_ALL]: 'All',
  [SHOW_ACTIVE]: 'Active',
  [SHOW_COMPLETED]: 'Completed'
}

const Footer = (props) => {
  const { activeCount, completedCount, onClearCompleted, onUndoDelete, hasDeleted } = props
  const itemWord = activeCount === 1 ? 'item' : 'items'

  return (
    <>
      <footer className="footer">
        <span className="todo-count">
          <strong>{activeCount || 'No'}</strong> {itemWord} left
        </span>

        <ul className="filters">
          {Object.keys(FILTER_TITLES).map(filter =>
            <li key={filter}>
              <FilterLink filter={filter}>
                {FILTER_TITLES[filter]}
              </FilterLink>
            </li>
          )}
        </ul>

        {
          !!completedCount &&
          <button
            className="clear-completed"
            onClick={onClearCompleted}
          >
            Clear completed
          </button>
        }
      </footer>

      {/* 🔥 Barra de desfazer (separada e alinhada corretamente) */}
      {
        hasDeleted && (
          <div style={{
            width: '100%',
            marginTop: '10px',
            padding: '10px',
            background: '#f5f5f5',
            borderTop: '1px solid #ddd',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxSizing: 'border-box',
            position: 'relative',   
            zIndex: 10             
          }}>
            <span>Tarefa removida</span>

            <button
              onClick={onUndoDelete}
              style={{
                background: '#007bff',
                color: 'white',
                border: 'none',
                padding: '6px 12px',
                cursor: 'pointer',
                borderRadius: '4px'
              }}
            >
              ↩️ Desfazer
            </button>
          </div>
        )
      }
    </>
  )
}

Footer.propTypes = {
  completedCount: PropTypes.number.isRequired,
  activeCount: PropTypes.number.isRequired,
  onClearCompleted: PropTypes.func.isRequired,
  onUndoDelete: PropTypes.func.isRequired,
  hasDeleted: PropTypes.bool.isRequired,
}

export default Footer