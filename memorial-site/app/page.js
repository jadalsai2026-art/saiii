'use client'
import { useState, useEffect, useRef } from 'react'

const css = `
  @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  .page { min-height:100vh; background:#080808; }
  .login-wrap { min-height:100vh; display:flex; align-items:center; justify-content:center; background:#080808; position:relative; overflow:hidden; }
  .login-card { position:relative; z-index:1; text-align:center; padding:70px 60px; max-width:440px; width:90%; animation:fadeUp 1s ease both; }
  .login-ornament { color:#c9a96e; font-size:1.2rem; letter-spacing:14px; margin-bottom:28px; opacity:0.4; }
  .login-title { font-family:'Cormorant Garamond',serif; font-size:clamp(2.2rem,6vw,3.4rem); font-weight:300; font-style:italic; color:#e2d4c0; line-height:1.2; margin-bottom:10px; }
  .login-sub { font-weight:200; letter-spacing:5px; font-size:0.62rem; text-transform:uppercase; color:#3a3733; margin-bottom:50px; }
  .login-input { width:100%; background:transparent; border:none; border-bottom:1px solid #2a2826; padding:14px 0; color:#e2d4c0; font-weight:300; font-size:1rem; text-align:center; letter-spacing:6px; outline:none; transition:border-color 0.4s; caret-color:#c9a96e; margin-bottom:36px; }
  .login-input:focus { border-bottom-color:#c9a96e44; }
  .login-input::placeholder { color:#222; }
  .login-btn { background:transparent; border:1px solid #c9a96e44; color:#c9a96e; padding:13px 48px; font-weight:300; letter-spacing:5px; text-transform:uppercase; font-size:0.65rem; cursor:pointer; transition:all 0.4s; width:100%; }
  .login-btn:hover { background:#c9a96e0d; border-color:#c9a96e; }
  .login-err { color:#9a5a5a; font-size:0.72rem; letter-spacing:2px; margin-top:18px; animation:fadeIn 0.3s ease; }
  .site-header { padding:60px 40px 40px; border-bottom:1px solid #111; text-align:center; position:relative; }
  .header-ornament { color:#c9a96e; letter-spacing:16px; font-size:0.85rem; opacity:0.3; margin-bottom:18px; }
  .site-title { font-family:'Cormorant Garamond',serif; font-size:clamp(2.4rem,6vw,4rem); font-weight:300; font-style:italic; color:#e2d4c0; line-height:1.15; }
  .site-subtitle { font-weight:200; letter-spacing:5px; font-size:0.62rem; text-transform:uppercase; color:#3a3733; margin-top:14px; }
  .nav { display:flex; justify-content:center; border-bottom:1px solid #111; }
  .nav-btn { background:none; border:none; border-bottom:2px solid transparent; color:#333; padding:18px 36px; font-weight:300; letter-spacing:4px; text-transform:uppercase; font-size:0.62rem; cursor:pointer; transition:all 0.3s; }
  .nav-btn:hover { color:#7a6f63; }
  .nav-btn.active { color:#c9a96e; border-bottom-color:#c9a96e; }
  .gallery-wrap { padding:50px 40px; max-width:1300px; margin:0 auto; }
  .gallery-grid { columns:3; column-gap:12px; }
  @media(max-width:900px){.gallery-grid{columns:2;}} @media(max-width:560px){.gallery-grid{columns:1;}}
  .gallery-item { break-inside:avoid; margin-bottom:12px; overflow:hidden; cursor:pointer; background:#111; }
  .gallery-item img { width:100%; display:block; transition:transform 0.6s,filter 0.4s; filter:brightness(0.92) saturate(0.85); }
  .gallery-item:hover img { transform:scale(1.04); filter:brightness(1) saturate(1); }
  .gallery-empty { text-align:center; padding:100px 40px; color:#2a2826; font-family:'Cormorant Garamond',serif; font-style:italic; font-size:1.3rem; }
  .lightbox { position:fixed; inset:0; background:rgba(0,0,0,0.96); z-index:1000; display:flex; align-items:center; justify-content:center; animation:fadeIn 0.2s ease; }
  .lightbox img { max-width:92vw; max-height:90vh; object-fit:contain; }
  .lightbox-close { position:fixed; top:28px; right:36px; background:none; border:none; color:#3a3733; font-size:1.6rem; cursor:pointer; transition:color 0.3s; }
  .lightbox-close:hover { color:#c9a96e; }
  .lb-prev,.lb-next { position:fixed; top:50%; transform:translateY(-50%); background:none; border:none; color:#3a3733; font-size:2.5rem; cursor:pointer; padding:20px; transition:color 0.3s; font-family:'Cormorant Garamond',serif; }
  .lb-prev{left:10px;} .lb-next{right:10px;}
  .lb-prev:hover,.lb-next:hover { color:#c9a96e; }
  .msgs-wrap { padding:50px 40px; max-width:760px; margin:0 auto; }
  .msg-card { border:1px solid #161412; padding:40px 44px; margin-bottom:24px; background:linear-gradient(135deg,#0f0e0d,#080808); animation:fadeUp 0.6s ease both; }
  .msg-date { font-weight:200; letter-spacing:4px; font-size:0.6rem; text-transform:uppercase; color:#c9a96e55; margin-bottom:18px; }
  .msg-text { font-family:'Cormorant Garamond',serif; font-size:clamp(1.1rem,2vw,1.35rem); font-style:italic; font-weight:300; color:#c8b896; line-height:1.95; }
  .msg-empty { text-align:center; padding:100px 40px; color:#2a2826; font-family:'Cormorant Garamond',serif; font-style:italic; font-size:1.3rem; }
  .admin-wrap { padding:50px 40px; max-width:740px; margin:0 auto; }
  .admin-heading { font-family:'Cormorant Garamond',serif; font-size:1.5rem; font-style:italic; color:#c8b896; margin-bottom:6px; }
  .admin-rule { border:none; border-top:1px solid #161412; margin-bottom:30px; }
  .upload-zone { border:1px dashed #2a2826; padding:50px; text-align:center; cursor:pointer; transition:all 0.4s; margin-bottom:20px; }
  .upload-zone:hover,.upload-zone.drag { border-color:#c9a96e44; background:#c9a96e05; }
  .upload-icon { font-size:2rem; margin-bottom:12px; opacity:0.3; }
  .upload-hint { font-weight:200; letter-spacing:3px; font-size:0.65rem; text-transform:uppercase; color:#4a4540; }
  .upload-input { display:none; }
  .field-label { display:block; font-weight:200; letter-spacing:4px; font-size:0.62rem; text-transform:uppercase; color:#4a4540; margin-bottom:10px; }
  .field-input,.field-textarea { width:100%; background:transparent; border:none; border-bottom:1px solid #1f1e1e; padding:12px 0; color:#e2d4c0; font-weight:300; font-size:1rem; outline:none; transition:border-color 0.3s; caret-color:#c9a96e; margin-bottom:26px; }
  .field-textarea { font-family:'Cormorant Garamond',serif; font-size:1.15rem; font-style:italic; resize:none; min-height:150px; line-height:1.85; }
  .field-input:focus,.field-textarea:focus { border-bottom-color:#c9a96e33; }
  .field-input::placeholder,.field-textarea::placeholder { color:#222; }
  .action-btn { background:transparent; border:1px solid #c9a96e44; color:#c9a96e; padding:13px 36px; font-weight:300; letter-spacing:4px; text-transform:uppercase; font-size:0.65rem; cursor:pointer; transition:all 0.3s; }
  .action-btn:hover { background:#c9a96e0d; border-color:#c9a96e88; }
  .action-btn:disabled { opacity:0.3; cursor:not-allowed; }
  .admin-photos-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(150px,1fr)); gap:10px; margin-bottom:20px; }
  .admin-photo-item { position:relative; aspect-ratio:1; overflow:hidden; background:#111; }
  .admin-photo-item img { width:100%; height:100%; object-fit:cover; }
  .admin-photo-del { position:absolute; top:6px; right:6px; background:#080808cc; border:1px solid #9a5a5a44; color:#9a5a5a; width:28px; height:28px; font-size:0.8rem; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:all 0.2s; opacity:0; }
  .admin-photo-item:hover .admin-photo-del { opacity:1; }
  .admin-photo-del:hover { background:#9a5a5a22; border-color:#9a5a5a; }
  .admin-msg-item { border:1px solid #161412; padding:18px 22px; margin-bottom:10px; display:flex; gap:14px; align-items:flex-start; }
  .admin-msg-text { flex:1; font-family:'Cormorant Garamond',serif; font-style:italic; font-size:1rem; color:#7a6f63; line-height:1.7; }
  .admin-msg-date { font-size:0.58rem; color:#333; letter-spacing:2px; margin-top:5px; }
  .danger-btn { background:transparent; border:1px solid #9a5a5a33; color:#7a4a4a; padding:6px 12px; font-weight:200; letter-spacing:2px; font-size:0.58rem; cursor:pointer; transition:all 0.3s; flex-shrink:0; }
  .danger-btn:hover { border-color:#9a5a5a; color:#9a5a5a; }
  .toast { position:fixed; bottom:32px; right:32px; background:#111; border:1px solid #c9a96e33; color:#c9a96e; padding:14px 28px; font-weight:200; letter-spacing:3px; font-size:0.65rem; text-transform:uppercase; animation:fadeUp 0.4s ease; z-index:999; }
  .loading { text-align:center; padding:60px; color:#2a2826; letter-spacing:3px; font-size:0.65rem; text-transform:uppercase; }
  .section-gap { margin-bottom:60px; }
  .logout-link { position:absolute; top:28px; right:36px; background:none; border:none; color:#2a2826; cursor:pointer; letter-spacing:3px; font-size:0.58rem; text-transform:uppercase; transition:color 0.3s; }
  .logout-link:hover { color:#7a6f63; }
`

export default function Home() {
  const [view, setView] = useState('loading')
  const [pw, setPw] = useState('')
  const [loginErr, setLoginErr] = useState('')
  const [tab, setTab] = useState('gallery')
  const [photos, setPhotos] = useState([])
  const [messages, setMessages] = useState([])
  const [lightbox, setLightbox] = useState(null)
  const [loadingData, setLoadingData] = useState(false)
  const [toast, setToast] = useState('')
  const [uploading, setUploading] = useState(false)
  const [msgText, setMsgText] = useState('')
  const [msgDate, setMsgDate] = useState('')
  const [sending, setSending] = useState(false)
  const [dragging, setDragging] = useState(false)
  const fileRef = useRef()

  const title = process.env.NEXT_PUBLIC_SITE_TITLE || 'For You'
  const subtitle = process.env.NEXT_PUBLIC_SITE_SUBTITLE || 'A few things I never said out loud'

  useEffect(() => {
    const stored = sessionStorage.getItem('msv')
    if (stored === 'viewer') { setView('site'); loadData() }
    else if (stored === 'admin') { setView('admin'); loadData() }
    else setView('login')
  }, [])

  async function loadData() {
    setLoadingData(true)
    const [pr, mr] = await Promise.all([fetch('/api/photos'), fetch('/api/messages')])
    const pd = await pr.json(); const md = await mr.json()
    setPhotos(pd.photos || []); setMessages(md.messages || [])
    setLoadingData(false)
  }

  function showToast(m) { setToast(m); setTimeout(() => setToast(''), 3000) }

  async function handleLogin(e) {
    e.preventDefault()
    const res = await fetch('/api/auth', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ password: pw }) })
    const d = await res.json()
    if (!res.ok) { setLoginErr('Wrong password.'); setPw(''); return }
    sessionStorage.setItem('msv', d.role)
    setView(d.role === 'admin' ? 'admin' : 'site')
    loadData()
  }

  async function handleUpload(files) {
    if (!files?.length) return
    setUploading(true)
    const fd = new FormData()
    Array.from(files).forEach(f => fd.append('files', f))
    const res = await fetch('/api/upload', { method:'POST', body: fd })
    const d = await res.json()
    setPhotos(prev => [...(d.photos || []), ...prev])
    setUploading(false); showToast('Photos saved ✦')
  }

  async function deletePhoto(publicId) {
    if (!confirm('Remove this photo?')) return
    await fetch('/api/photos', { method:'DELETE', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ publicId }) })
    setPhotos(prev => prev.filter(p => p.publicId !== publicId))
    showToast('Removed')
  }

  async function sendMessage(e) {
    e.preventDefault(); setSending(true)
    const res = await fetch('/api/messages', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ text: msgText, date: msgDate }) })
    const d = await res.json()
    setMessages(prev => [d.message, ...prev])
    setMsgText(''); setMsgDate(''); setSending(false); showToast('Letter saved ✦')
  }

  async function deleteMessage(id) {
    if (!confirm('Delete this letter?')) return
    await fetch('/api/messages', { method:'DELETE', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ id }) })
    setMessages(prev => prev.filter(m => m.id !== id)); showToast('Deleted')
  }

  function logout() { sessionStorage.removeItem('msv'); setView('login'); setPw(''); setPhotos([]); setMessages([]) }

  useEffect(() => {
    if (lightbox === null) return
    const h = e => {
      if (e.key === 'ArrowLeft') setLightbox(i => (i - 1 + photos.length) % photos.length)
      if (e.key === 'ArrowRight') setLightbox(i => (i + 1) % photos.length)
      if (e.key === 'Escape') setLightbox(null)
    }
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h)
  }, [lightbox, photos.length])

  if (view === 'loading') return <><style>{css}</style></>

  // ── LOGIN ──
  if (view === 'login') return (
    <><style>{css}</style>
    <div className="login-wrap">
      <div className="login-card">
        <div className="login-ornament">✦ ✦ ✦</div>
        <div className="login-title">{title}</div>
        <div className="login-sub">Private · Enter your password</div>
        <form onSubmit={handleLogin}>
          <input className="login-input" type="password" placeholder="••••••••" value={pw} onChange={e => { setPw(e.target.value); setLoginErr('') }} autoFocus />
          <button className="login-btn" type="submit">Open</button>
        </form>
        {loginErr && <div className="login-err">{loginErr}</div>}
      </div>
    </div></>
  )

  // ── VIEWER ──
  if (view === 'site') return (
    <><style>{css}</style>
    <div className="page">
      <header className="site-header">
        <div className="header-ornament">— ✦ —</div>
        <div className="site-title">{title}</div>
        <div className="site-subtitle">{subtitle}</div>
        <button className="logout-link" onClick={logout}>Leave</button>
      </header>
      <nav className="nav">
        <button className={`nav-btn${tab==='gallery'?' active':''}`} onClick={() => setTab('gallery')}>Photos</button>
        <button className={`nav-btn${tab==='messages'?' active':''}`} onClick={() => setTab('messages')}>Letters</button>
      </nav>

      {tab === 'gallery' && (
        <div className="gallery-wrap">
          {loadingData ? <div className="loading">Loading…</div> : photos.length === 0
            ? <div className="gallery-empty">Photos coming soon.</div>
            : <div className="gallery-grid">
                {photos.map((p,i) => (
                  <div className="gallery-item" key={p.publicId} style={{animationDelay:`${i*0.05}s`}} onClick={() => setLightbox(i)}>
                    <img src={p.url} alt="" loading="lazy" />
                  </div>
                ))}
              </div>
          }
        </div>
      )}

      {tab === 'messages' && (
        <div className="msgs-wrap">
          {loadingData ? <div className="loading">Loading…</div> : messages.length === 0
            ? <div className="msg-empty">Letters coming soon.</div>
            : messages.map((m,i) => (
              <div className="msg-card" key={m.id} style={{animationDelay:`${i*0.08}s`}}>
                {(m.date || m.createdAt) && <div className="msg-date">{m.date || new Date(m.createdAt).toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'})}</div>}
                <div className="msg-text">{m.text}</div>
              </div>
            ))
          }
        </div>
      )}

      {lightbox !== null && photos[lightbox] && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
          <button className="lb-prev" onClick={e => { e.stopPropagation(); setLightbox(i => (i-1+photos.length)%photos.length) }}>‹</button>
          <img src={photos[lightbox].url} onClick={e => e.stopPropagation()} />
          <button className="lb-next" onClick={e => { e.stopPropagation(); setLightbox(i => (i+1)%photos.length) }}>›</button>
        </div>
      )}
    </div></>
  )

  // ── ADMIN ──
  if (view === 'admin') return (
    <><style>{css}</style>
    <div className="page">
      <header className="site-header">
        <div className="header-ornament">— ✦ Admin ✦ —</div>
        <div className="site-title" style={{fontSize:'2rem'}}>Manage the Site</div>
        <button className="logout-link" onClick={logout}>Logout</button>
      </header>
      <nav className="nav">
        <button className={`nav-btn${tab==='gallery'?' active':''}`} onClick={() => setTab('gallery')}>Upload Photos</button>
        <button className={`nav-btn${tab==='messages'?' active':''}`} onClick={() => setTab('messages')}>Write Letter</button>
        <button className={`nav-btn${tab==='manage'?' active':''}`} onClick={() => setTab('manage')}>Manage All</button>
      </nav>

      <div className="admin-wrap">

        {tab === 'gallery' && (
          <div className="section-gap">
            <div className="admin-heading">Upload Photos</div>
            <hr className="admin-rule" />
            <div className={`upload-zone${dragging?' drag':''}`}
              onDragOver={e => { e.preventDefault(); setDragging(true) }}
              onDragLeave={() => setDragging(false)}
              onDrop={e => { e.preventDefault(); setDragging(false); handleUpload(e.dataTransfer.files) }}
              onClick={() => fileRef.current?.click()}>
              <div className="upload-icon">🖼</div>
              <div className="upload-hint">Click or drag & drop photos here</div>
              <div style={{color:'#2a2826',fontSize:'0.6rem',letterSpacing:'2px',marginTop:'8px'}}>Multiple files supported</div>
            </div>
            <input ref={fileRef} className="upload-input" type="file" accept="image/*" multiple onChange={e => handleUpload(e.target.files)} />
            {uploading && <div style={{color:'#c9a96e66',fontSize:'0.62rem',letterSpacing:'3px',textTransform:'uppercase',marginTop:'12px'}}>Uploading to Cloudinary…</div>}
          </div>
        )}

        {tab === 'messages' && (
          <div className="section-gap">
            <div className="admin-heading">Write a Letter</div>
            <hr className="admin-rule" />
            <form onSubmit={sendMessage}>
              <label className="field-label">Date shown (optional)</label>
              <input className="field-input" type="text" placeholder="e.g. January 14, 2024" value={msgDate} onChange={e => setMsgDate(e.target.value)} />
              <label className="field-label">Your words</label>
              <textarea className="field-textarea" placeholder="Write what's in your heart…" value={msgText} onChange={e => setMsgText(e.target.value)} required rows={7} />
              <button className="action-btn" type="submit" disabled={sending || !msgText.trim()}>{sending ? 'Saving…' : 'Save Letter'}</button>
            </form>
          </div>
        )}

        {tab === 'manage' && (
          <div>
            <div className="section-gap">
              <div className="admin-heading">Photos ({photos.length})</div>
              <hr className="admin-rule" />
              {photos.length === 0
                ? <div style={{color:'#2a2826',fontStyle:'italic',fontFamily:'Cormorant Garamond,serif'}}>No photos yet.</div>
                : <div className="admin-photos-grid">
                    {photos.map(p => (
                      <div className="admin-photo-item" key={p.publicId}>
                        <img src={p.url} alt="" loading="lazy" />
                        <button className="admin-photo-del" onClick={() => deletePhoto(p.publicId)}>✕</button>
                      </div>
                    ))}
                  </div>
              }
            </div>
            <div className="section-gap">
              <div className="admin-heading">Letters ({messages.length})</div>
              <hr className="admin-rule" />
              {messages.length === 0
                ? <div style={{color:'#2a2826',fontStyle:'italic',fontFamily:'Cormorant Garamond,serif'}}>No letters yet.</div>
                : messages.map(m => (
                  <div className="admin-msg-item" key={m.id}>
                    <div style={{flex:1}}>
                      <div className="admin-msg-text">{m.text.length > 140 ? m.text.slice(0,140)+'…' : m.text}</div>
                      <div className="admin-msg-date">{m.date || new Date(m.createdAt).toLocaleDateString()}</div>
                    </div>
                    <button className="danger-btn" onClick={() => deleteMessage(m.id)}>Delete</button>
                  </div>
                ))
              }
            </div>
          </div>
        )}

      </div>
    </div>
    {toast && <div className="toast">{toast}</div>}
    </>
  )
}
