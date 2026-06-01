import { useState } from 'react'
import { TC, hexA } from '../design'
import { Ico } from './Ico'
import { useTimerStore } from '../stores/timerStore'

interface TodoPanelProps {
  onClose: () => void
}

export function TodoPanel({ onClose }: TodoPanelProps) {
  const [inputValue, setInputValue] = useState('')
  const todos = useTimerStore((s) => s.todos)
  const addTodo = useTimerStore((s) => s.addTodo)
  const toggleTodo = useTimerStore((s) => s.toggleTodo)
  const deleteTodo = useTimerStore((s) => s.deleteTodo)
  const completedPomodoros = useTimerStore((s) => s.completedPomodoros)

  const incomplete = todos.filter((t) => !t.completed)
  const completed = todos.filter((t) => t.completed)

  const handleAdd = () => {
    const title = inputValue.trim()
    if (!title) return
    addTodo(title)
    setInputValue('')
  }

  const getPomodoroCount = (todoId: string) =>
    completedPomodoros.filter((p) => p.todoId === todoId).length

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 50,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: hexA('#000000', 0.72),
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }}
      onClick={onClose}
    >
      <div
        style={{
          position: 'relative', width: '100%', maxWidth: 440,
          maxHeight: '85vh', display: 'flex', flexDirection: 'column',
          borderRadius: 18,
          background: `linear-gradient(155deg, ${hexA('#16294d', 0.72)}, ${hexA('#081428', 0.78)})`,
          border: `1px solid ${TC.glassBorderHi}`,
          boxShadow: `0 24px 60px ${hexA('#000000', 0.55)}, inset 0 1px 0 ${hexA('#ffffff', 0.08)}, 0 0 40px ${hexA(TC.cyan, 0.08)}`,
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* top sheen */}
        <div style={{
          position: 'absolute', top: 0, left: 16, right: 16, height: 1,
          background: `linear-gradient(90deg, transparent, ${hexA(TC.cyan, 0.45)}, transparent)`,
          borderRadius: '18px 18px 0 0',
        }} />

        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '18px 20px 16px',
          borderBottom: `1px solid ${TC.glassBorder}`,
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Ico name="list" size={17} color={TC.cyan} />
            <span style={{ fontFamily: TC.font, fontWeight: 700, fontSize: 15, color: TC.textHi, letterSpacing: '0.06em' }}>
              待辦清單
            </span>
            {incomplete.length > 0 && (
              <span style={{
                padding: '2px 8px', borderRadius: 999,
                background: hexA(TC.cyan, 0.18), border: `1px solid ${hexA(TC.cyan, 0.35)}`,
                color: TC.cyan, fontSize: 11.5, fontWeight: 700, fontFamily: TC.font,
              }}>
                {incomplete.length}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            style={{
              width: 28, height: 28, borderRadius: '50%', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: hexA('#ffffff', 0.07), border: `1px solid ${TC.glassBorder}`,
              color: TC.textDim, fontSize: 13, fontFamily: TC.font,
            }}
          >
            ✕
          </button>
        </div>

        {/* Input row */}
        <div style={{
          display: 'flex', gap: 8, padding: '12px 20px',
          borderBottom: `1px solid ${TC.glassBorder}`,
          flexShrink: 0,
        }}>
          <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="新增待辦事項..."
            style={{
              flex: 1, padding: '8px 12px', borderRadius: 10,
              background: hexA('#060c1c', 0.8), border: `1px solid ${TC.glassBorder}`,
              color: TC.textHi, fontFamily: TC.font, fontSize: 13,
              outline: 'none',
            }}
          />
          <button
            onClick={handleAdd}
            disabled={!inputValue.trim()}
            style={{
              padding: '8px 16px', borderRadius: 10, cursor: 'pointer',
              fontFamily: TC.font, fontWeight: 700, fontSize: 13,
              border: `1px solid ${hexA(TC.cyan, 0.55)}`,
              background: inputValue.trim()
                ? `linear-gradient(180deg, ${hexA(TC.cyan, 0.95)}, ${hexA('#1f8fd6', 0.95)})`
                : hexA('#0d1d38', 0.5),
              color: inputValue.trim() ? '#03101e' : TC.textDim,
              boxShadow: inputValue.trim() ? `0 4px 16px ${hexA(TC.cyan, 0.35)}` : 'none',
              opacity: inputValue.trim() ? 1 : 0.5,
            }}
          >
            新增
          </button>
        </div>

        {/* List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '12px 20px' }}>
          {todos.length === 0 ? (
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', padding: '48px 0',
              color: TC.textDim, fontFamily: TC.font,
            }}>
              <Ico name="star" size={32} color={hexA(TC.steel, 0.4)} />
              <p style={{ fontSize: 13, marginTop: 12, color: TC.textDim }}>還沒有待辦事項</p>
              <p style={{ fontSize: 11.5, marginTop: 4, color: hexA(TC.textDim, 0.6) }}>新增一個來開始吧！</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {incomplete.map((todo) => (
                <TodoItem
                  key={todo.id}
                  title={todo.title}
                  completed={false}
                  pomodoroCount={getPomodoroCount(todo.id)}
                  onToggle={() => toggleTodo(todo.id)}
                  onDelete={() => deleteTodo(todo.id)}
                />
              ))}
              {completed.length > 0 && (
                <>
                  <div style={{
                    fontSize: 11, color: TC.textDim, letterSpacing: '0.16em',
                    fontFamily: TC.font, padding: '10px 4px 4px',
                  }}>
                    已完成
                  </div>
                  {completed.map((todo) => (
                    <TodoItem
                      key={todo.id}
                      title={todo.title}
                      completed
                      pomodoroCount={getPomodoroCount(todo.id)}
                      onToggle={() => toggleTodo(todo.id)}
                      onDelete={() => deleteTodo(todo.id)}
                    />
                  ))}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function TodoItem({
  title, completed, pomodoroCount, onToggle, onDelete,
}: {
  title: string
  completed: boolean
  pomodoroCount: number
  onToggle: () => void
  onDelete: () => void
}) {
  return (
    <div
      className="todo-item"
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '9px 10px', borderRadius: 10,
        background: completed ? hexA('#ffffff', 0.02) : hexA('#0a1830', 0.5),
        border: `1px solid ${completed ? hexA('#ffffff', 0.04) : TC.glassBorder}`,
        opacity: completed ? 0.55 : 1,
        transition: 'background 0.15s',
      }}
    >
      {/* checkbox */}
      <button
        onClick={onToggle}
        style={{
          width: 20, height: 20, borderRadius: '50%', flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
          border: `2px solid ${completed ? TC.teal : hexA(TC.steel, 0.5)}`,
          background: completed ? hexA(TC.teal, 0.25) : 'transparent',
        }}
      >
        {completed && <Ico name="check" size={11} color={TC.teal} stroke={2.5} />}
      </button>

      <span style={{
        flex: 1, fontSize: 13, fontFamily: TC.font,
        color: completed ? TC.textDim : TC.textMid,
        textDecoration: completed ? 'line-through' : 'none',
        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
      }}>
        {title}
      </span>

      {pomodoroCount > 0 && (
        <span style={{
          display: 'flex', alignItems: 'center', gap: 4,
          fontSize: 11, color: TC.textDim, fontFamily: TC.mono, flexShrink: 0,
        }}>
          <Ico name="rocket" size={11} color={TC.textDim} />
          {pomodoroCount}
        </span>
      )}

      <button
        onClick={onDelete}
        className="todo-delete"
        style={{
          width: 20, height: 20, borderRadius: 5, flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', border: 'none', background: 'transparent',
          color: TC.textDim, fontSize: 12, opacity: 0,
          transition: 'opacity 0.15s, color 0.15s',
        }}
      >
        ✕
      </button>
    </div>
  )
}
