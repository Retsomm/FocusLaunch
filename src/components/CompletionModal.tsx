import { useState } from 'react'
import { TC, hexA } from '../design'
import { Ico } from './Ico'
import { useTimerStore } from '../stores/timerStore'

export function CompletionModal() {
  const [label, setLabel] = useState('')
  const [selectedTodoId, setSelectedTodoId] = useState<string | null>(null)
  const [creatingNew, setCreatingNew] = useState(false)
  const [newTodoTitle, setNewTodoTitle] = useState('')

  const setShowCompletionModal = useTimerStore((s) => s.setShowCompletionModal)
  const addCompletedPomodoro = useTimerStore((s) => s.addCompletedPomodoro)
  const todos = useTimerStore((s) => s.todos)
  const addTodo = useTimerStore((s) => s.addTodo)

  const incompleteTodos = todos.filter((t) => !t.completed)

  const handleSave = () => {
    let todoId = selectedTodoId ?? undefined
    if (creatingNew && newTodoTitle.trim()) {
      todoId = addTodo(newTodoTitle.trim())
    }
    addCompletedPomodoro({ timestamp: Date.now(), label, todoId })
    setShowCompletionModal(false)
  }

  const selectTodo = (id: string) => {
    setSelectedTodoId(id === selectedTodoId ? null : id)
    setCreatingNew(false)
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 50,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: hexA('#000000', 0.72),
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
    }}>
      <div style={{
        position: 'relative',
        width: 380, maxHeight: '90vh',
        overflowY: 'auto',
        borderRadius: 18,
        background: `linear-gradient(155deg, ${hexA('#16294d', 0.75)}, ${hexA('#081428', 0.82)})`,
        border: `1px solid ${TC.glassBorderHi}`,
        boxShadow: `0 24px 60px ${hexA('#000000', 0.55)}, inset 0 1px 0 ${hexA('#ffffff', 0.08)}, 0 0 50px ${hexA(TC.cyan, 0.1)}`,
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        padding: '28px 24px 24px',
        display: 'flex', flexDirection: 'column', gap: 20,
      }}>
        {/* top sheen */}
        <div style={{
          position: 'absolute', top: 0, left: 16, right: 16, height: 1,
          background: `linear-gradient(90deg, transparent, ${hexA(TC.cyan, 0.5)}, transparent)`,
        }} />

        {/* hero */}
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%', margin: '0 auto 14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: `radial-gradient(circle, ${hexA(TC.cyan, 0.25)}, transparent 70%)`,
            border: `1px solid ${hexA(TC.cyan, 0.3)}`,
          }}>
            <Ico name="rocket" size={28} color={TC.cyan} stroke={1.5} />
          </div>
          <h2 style={{ fontFamily: TC.font, fontWeight: 800, fontSize: 20, color: TC.textHi, letterSpacing: '0.08em', margin: 0 }}>
            任務完成！
          </h2>
          <p style={{ fontSize: 12.5, color: TC.textDim, marginTop: 6, fontFamily: TC.font, letterSpacing: '0.06em' }}>
            記錄這次任務吧
          </p>
        </div>

        {/* label input */}
        <div>
          <label style={{ display: 'block', fontSize: 11.5, color: TC.textDim, letterSpacing: '0.12em', fontFamily: TC.font, marginBottom: 8 }}>
            任務標籤
          </label>
          <input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="這段時間做了什麼？"
            style={{
              width: '100%', padding: '9px 12px', borderRadius: 10,
              background: hexA('#060c1c', 0.8), border: `1px solid ${TC.glassBorder}`,
              color: TC.textHi, fontFamily: TC.font, fontSize: 13,
              outline: 'none', boxSizing: 'border-box',
            }}
          />
        </div>

        {/* todo binding */}
        <div>
          <label style={{ display: 'block', fontSize: 11.5, color: TC.textDim, letterSpacing: '0.12em', fontFamily: TC.font, marginBottom: 8 }}>
            綁定待辦事項
          </label>

          {incompleteTodos.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 8, maxHeight: 148, overflowY: 'auto' }}>
              {incompleteTodos.map((todo) => {
                const sel = selectedTodoId === todo.id
                return (
                  <button
                    key={todo.id}
                    onClick={() => selectTodo(todo.id)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '8px 12px', borderRadius: 9, cursor: 'pointer', textAlign: 'left',
                      border: `1px solid ${sel ? hexA(TC.cyan, 0.45) : TC.glassBorder}`,
                      background: sel ? hexA(TC.cyan, 0.12) : hexA('#0a1830', 0.4),
                      fontFamily: TC.font, fontSize: 13,
                      color: sel ? TC.textHi : TC.textMid,
                      transition: 'background 0.12s, border-color 0.12s',
                    }}
                  >
                    <span style={{
                      width: 14, height: 14, borderRadius: '50%', flexShrink: 0,
                      border: `2px solid ${sel ? TC.cyan : hexA(TC.steel, 0.5)}`,
                      background: sel ? hexA(TC.cyan, 0.3) : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {sel && <span style={{ width: 6, height: 6, borderRadius: '50%', background: TC.cyan, display: 'block' }} />}
                    </span>
                    <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {todo.title}
                    </span>
                  </button>
                )
              })}
            </div>
          )}

          {creatingNew ? (
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                autoFocus
                value={newTodoTitle}
                onChange={(e) => setNewTodoTitle(e.target.value)}
                onKeyDown={(e) => e.key === 'Escape' && setCreatingNew(false)}
                placeholder="輸入待辦事項..."
                style={{
                  flex: 1, padding: '8px 12px', borderRadius: 9,
                  background: hexA('#060c1c', 0.8), border: `1px solid ${hexA(TC.cyan, 0.4)}`,
                  color: TC.textHi, fontFamily: TC.font, fontSize: 13, outline: 'none',
                }}
              />
              <button
                onClick={() => { setCreatingNew(false); setNewTodoTitle('') }}
                style={{
                  padding: '8px 12px', borderRadius: 9, cursor: 'pointer',
                  background: hexA('#0d1d38', 0.5), border: `1px solid ${TC.glassBorder}`,
                  color: TC.textDim, fontFamily: TC.font, fontSize: 13,
                }}
              >
                ✕
              </button>
            </div>
          ) : (
            <button
              onClick={() => { setCreatingNew(true); setSelectedTodoId(null) }}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                width: '100%', padding: '8px 12px', borderRadius: 9,
                border: `1px dashed ${hexA(TC.steel, 0.35)}`,
                background: 'transparent', cursor: 'pointer',
                color: TC.textDim, fontFamily: TC.font, fontSize: 13,
              }}
            >
              <Ico name="plus" size={14} color={TC.textDim} />
              新增待辦事項
            </button>
          )}
        </div>

        {/* actions */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={() => setShowCompletionModal(false)}
            style={{
              flex: 1, padding: '11px', borderRadius: 11, cursor: 'pointer',
              fontFamily: TC.font, fontWeight: 600, fontSize: 13,
              border: `1px solid ${TC.glassBorder}`,
              background: hexA('#0d1d38', 0.5), color: TC.textMid,
            }}
          >
            跳過
          </button>
          <button
            onClick={handleSave}
            style={{
              flex: 1, padding: '11px', borderRadius: 11, cursor: 'pointer',
              fontFamily: TC.font, fontWeight: 700, fontSize: 13,
              border: `1px solid ${hexA(TC.cyan, 0.55)}`,
              background: `linear-gradient(180deg, ${hexA(TC.cyan, 0.95)}, ${hexA('#1f8fd6', 0.95)})`,
              color: '#03101e',
              boxShadow: `0 6px 20px ${hexA(TC.cyan, 0.35)}, inset 0 1px 0 ${hexA('#ffffff', 0.4)}`,
            }}
          >
            儲存任務
          </button>
        </div>
      </div>
    </div>
  )
}
