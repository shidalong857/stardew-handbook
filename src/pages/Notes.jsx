import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import { useNotes } from '../context/NotesContext.jsx'

export default function Notes() {
  const { notes, addNote, updateNote, deleteNote } = useNotes()
  const [editing, setEditing] = useState(null)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tags, setTags] = useState('')

  const startAdd = () => {
    setEditing('new')
    setTitle('')
    setContent('')
    setTags('')
  }

  const startEdit = (note) => {
    setEditing(note.id)
    setTitle(note.title)
    setContent(note.content)
    setTags(note.tags?.join(', ') || '')
  }

  const saveNote = () => {
    if (!title.trim()) return
    const tagList = tags.split(',').map(t => t.trim()).filter(t => t)
    if (editing === 'new') {
      addNote({ title: title.trim(), content: content.trim(), tags: tagList })
    } else {
      updateNote(editing, { title: title.trim(), content: content.trim(), tags: tagList })
    }
    setEditing(null)
    setTitle('')
    setContent('')
    setTags('')
  }

  const cancel = () => {
    setEditing(null)
    setTitle('')
    setContent('')
    setTags('')
  }

  return (
    <div className="animate-fadeIn">
      <PageHeader icon="📝" title="我的笔记" description="添加个人笔记，收藏常用攻略内容" />

      <div className="mb-5">
        {editing ? (
          <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 card-shadow">
            <h2 className="text-lg font-bold mb-3 text-farm-text dark:text-dark-text">
              {editing === 'new' ? '添加新笔记' : '编辑笔记'}
            </h2>
            <div className="space-y-3">
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="标题"
                className="w-full px-3 py-2 rounded-lg bg-farm-bg dark:bg-dark-bg border border-farm-border dark:border-dark-border text-farm-text dark:text-dark-text"
              />
              <textarea
                value={content}
                onChange={e => setContent(e.target.value)}
                placeholder="内容..."
                rows={8}
                className="w-full px-3 py-2 rounded-lg bg-farm-bg dark:bg-dark-bg border border-farm-border dark:border-dark-border text-farm-text dark:text-dark-text"
              />
              <input
                type="text"
                value={tags}
                onChange={e => setTags(e.target.value)}
                placeholder="标签（用逗号分隔）"
                className="w-full px-3 py-2 rounded-lg bg-farm-bg dark:bg-dark-bg border border-farm-border dark:border-dark-border text-farm-text dark:text-dark-text text-sm"
              />
              <div className="flex gap-2">
                <button
                  onClick={saveNote}
                  className="px-4 py-2 bg-farm-green hover:bg-farm-green/90 text-white rounded-lg transition"
                >保存</button>
                <button
                  onClick={cancel}
                  className="px-4 py-2 bg-farm-border dark:bg-dark-border text-farm-text dark:text-dark-text rounded-lg transition"
                >取消</button>
                {editing !== 'new' && (
                  <button
                    onClick={() => { deleteNote(editing); cancel() }}
                    className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition ml-auto"
                  >删除</button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={startAdd}
            className="w-full px-4 py-3 bg-farm-surface dark:bg-dark-surface border-2 border-dashed border-farm-border dark:border-dark-border rounded-xl text-farm-text2 dark:text-dark-text2 hover:border-farm-green dark:hover:border-dark-green hover:text-farm-green dark:hover:text-dark-green transition card-shadow"
          >+ 添加新笔记</button>
        )}
      </div>

      {notes.length === 0 ? (
        <div className="text-center py-12 text-farm-text2 dark:text-dark-text2">
          <p className="text-4xl mb-3">📝</p>
          <p>还没有笔记，点击上方按钮添加第一个</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {notes.map((note, i) => (
            <div key={i} className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 card-shadow">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-bold text-farm-text dark:text-dark-text">{note.title}</h3>
                <button
                  onClick={() => startEdit(note)}
                  className="text-sm text-farm-text2 dark:text-dark-text2 hover:text-farm-green dark:hover:text-dark-green"
                >✏️ 编辑</button>
              </div>
              <p className="text-sm text-farm-text dark:text-dark-text whitespace-pre-wrap mb-3">{note.content}</p>
              {note.tags && note.tags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {note.tags.map((t, j) => (
                    <span key={j} className="text-xs px-2 py-1 rounded-full bg-farm-bg dark:bg-dark-bg text-farm-text2 dark:text-dark-text2 border border-farm-border dark:border-dark-border">
                      #{t}
                    </span>
                  ))}
                </div>
              )}
              <p className="text-xs text-farm-text2 dark:text-dark-text2 mt-3">
                创建: {new Date(note.createdAt).toLocaleString('zh-CN')}
                {note.updatedAt !== note.createdAt && (
                  <span className="ml-3">更新: {new Date(note.updatedAt).toLocaleString('zh-CN')}</span>
                )}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
