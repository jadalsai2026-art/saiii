'use client'
import { useState, useEffect } from 'react'

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [pw, setPw] = useState('')
  const [pwError, setPwError] = useState('')
  const [adminPw, setAdminPw] = useState('')
  const [tab, setTab] = useState('photos')

  // Photo form
  const [photoUrl, setPhotoUrl] = useState('')
  const [photoCaption, setPhotoCaption] = useState('')
  const [photoMsg, setPhotoMsg] = useState('')

  // Message form
  const [msgTitle, setMsgTitle] = useState('')
  const [msgBody, setMsgBody] = useState('')
  const [msgEmoji, setMsgEmoji] = useState('💕')
  const [msgMsg, setMsgMsg] = useState('')

  const [photos, setPhotos] = useState([])
  const [messages, setMessages] = useState([])

  const [loading, setLoading] = useState(false)

  const EMOJIS = ['💕','🌸','💌','✨','🌹','💫','🦋','🌙','💖','🥂','🎀','🌷']

  useEffect(() => {
    const saved = sessionStorage.getItem('admin_auth')
    if (saved) { setAuthed(true); setAdminPw(saved); }
  }, [])

  useEffect(() => {
    if (authed) { fetchAll() }
  }, [authed])

  async function fetchAll() {
    const [pr, mr] = await Promise.all([fetch('/api/photos'), fetch('/api/messages')])
    const [pd, md] = await Promise.all([pr.json(), mr.json()])
    setPhotos(pd.photos || [])
    setMessages(md.messages || [])
  }

  function handleLogin(e) {
    e.preventDefault()
    // We store admin pw and verify via API
    sessionStorage.setItem('admin_auth', pw)
    setAdminPw(pw)
    setAuthed(true)
    setPw('')
  }

  async function addPhoto(e) {
    e.preventDefault()
    setLoading(true)
    const r = await fetch('/api/photos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: adminPw, url: photoUrl, caption: photoCaption })
    })
    if (r.ok) {
      setPhotoMsg('✓ Photo added!')
      setPhotoUrl(''); setPhotoCaption('')
      await fetchAll()
    } else {
      setPhotoMsg('✗ Wrong admin password')
    }
    setLoading(false)
    setTimeout(() => setPhotoMsg(''), 3000)
  }

  async function deletePhoto(id) {
    await fetch('/api/photos', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: adminPw, id })
    })
    await fetchAll()
  }

  async function addMessage(e) {
    e.preventDefault()
    setLoading(true)
    const r = await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: adminPw, title: msgTitle, body: msgBody, emoji: msgEmoji })
    })
    if (r.ok) {
      setMsgMsg('✓ Message sent!')
      setMsgTitle(''); setMsgBody(''); setMsgEmoji('💕')
      await fetchAll()
    } else {
      setMsgMsg('✗ Wrong admin password')
    }
    setLoading(false)
    setTimeout(() => setMsgMsg(''), 3000)
  }

  async function deleteMessage(id) {
    await fetch('/api/messages', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: adminPw, id })
    })
    await fetchAll()
  }

  if (!authed) return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <style>{`
        @keyframes fadeIn { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .a-card { background:rgba(255,255,255,0.8); backdrop-filter:blur(20px); border:1.5px solid rgba(144,202,249,0.4); border-radius:24px; padding:56px 48px; max-width:400px; width:90%; text-align:center; animation:fadeIn 0.7s ease; box-shadow:0 16px 60px rgba(66,165,245,0.12); }
        .a-title { font-family:'Cormorant Garamond',serif; font-size:2rem; font-style:italic; color:#1565c0; margin-bottom:6px; }
        .a-sub { font-size:0.68rem; letter-spacing:3px; text-transform:uppercase; color:#90a4ae; margin-bottom:36px; }
        .a-input { width:100%; background:rgba(227,242,253,0.5); border:1.5px solid rgba(144,202,249,0.5); border-radius:50px; padding:13px 22px; font-size:0.95rem; color:#1565c0; text-align:center; letter-spacing:4px; outline:none; transition:all 0.3s; font-family:'Jost'; }
        .a-input:focus { border-color:#42a5f5; box-shadow:0 0 0 4px rgba(66,165,245,0.12); }
        .a-btn { margin-top:18px; width:100%; background:linear-gradient(135deg,#42a5f5,#1565c0); border:none; border-radius:50px; padding:14px; color:white; font-family:'Jost'; letter-spacing:3px; text-transform:uppercase; font-size:0.75rem; cursor:pointer; transition:all 0.3s; box-shadow:0 6px 20px rgba(66,165,245,0.28); }
        .a-btn:hover { transform:translateY(-2px); box-shadow:0 12px 30px rgba(66,165,245,0.35); }
      `}</style>
      <div className="a-card">
        <div className="a-title">Admin Panel</div>
        <div className="a-sub">Authorized Access Only</div>
        <form onSubmit={handleLogin}>
          <input className="a-input" type="password" placeholder="admin password" value={pw} onChange={e=>setPw(e.target.value)} autoFocus />
          <button className="a-btn" type="submit">Enter Admin ✦</button>
        </form>
        {pwError && <p style={{color:'#e91e8c',marginTop:14,fontSize:'0.82rem'}}>{pwError}</p>}
      </div>
    </div>
  )

  return (
    <div style={{ minHeight:'100vh', padding:'0 0 80px' }}>
      <style>{`
        @keyframes fadeIn { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        .admin-wrap { max-width:900px; margin:0 auto; padding:0 24px; }
        .admin-header { text-align:center; padding:48px 24px 32px; }
        .admin-title { font-family:'Cormorant Garamond',serif; font-size:2.2rem; font-style:italic; color:#1565c0; }
        .admin-sub { font-size:0.68rem; letter-spacing:3px; text-transform:uppercase; color:#90a4ae; margin-top:6px; }
        .a-tabs { display:flex; justify-content:center; gap:10px; margin-bottom:36px; }
        .a-tab { padding:9px 24px; border-radius:50px; border:1.5px solid rgba(144,202,249,0.45); background:rgba(255,255,255,0.55); color:#78909c; font-family:'Jost'; font-size:0.68rem; letter-spacing:3px; text-transform:uppercase; cursor:pointer; transition:all 0.3s; }
        .a-tab.active { background:linear-gradient(135deg,#42a5f5,#1565c0); border-color:transparent; color:white; box-shadow:0 4px 16px rgba(66,165,245,0.3); }
        .a-tab:hover:not(.active) { border-color:#90caf9; color:#1565c0; }

        /* FORM */
        .a-form { background:rgba(255,255,255,0.72); backdrop-filter:blur(16px); border:1.5px solid rgba(244,143,177,0.25); border-radius:22px; padding:36px 32px; margin-bottom:36px; box-shadow:0 4px 24px rgba(233,30,140,0.06); animation:fadeIn 0.4s ease; }
        .a-form-title { font-family:'Cormorant Garamond',serif; font-size:1.5rem; font-style:italic; color:#c2185b; margin-bottom:24px; }
        .a-field { margin-bottom:20px; }
        .a-label { display:block; font-size:0.65rem; letter-spacing:3px; text-transform:uppercase; color:#90a4ae; margin-bottom:8px; }
        .a-in { width:100%; background:rgba(252,228,236,0.3); border:1.5px solid rgba(244,143,177,0.3); border-radius:12px; padding:11px 16px; font-family:'Jost'; font-size:0.95rem; color:#4a148c; outline:none; transition:all 0.3s; }
        .a-in:focus { border-color:#f48fb1; background:rgba(252,228,236,0.55); box-shadow:0 0 0 3px rgba(244,143,177,0.12); }
        .a-ta { min-height:140px; resize:vertical; }
        .emoji-row { display:flex; flex-wrap:wrap; gap:8px; margin-top:4px; }
        .emoji-btn { font-size:1.5rem; background:rgba(255,255,255,0.6); border:1.5px solid rgba(244,143,177,0.2); border-radius:10px; padding:6px 10px; cursor:pointer; transition:all 0.2s; }
        .emoji-btn.selected { border-color:#f48fb1; background:rgba(252,228,236,0.7); transform:scale(1.15); }
        .a-submit { background:linear-gradient(135deg,#f06292,#42a5f5); border:none; border-radius:50px; padding:13px 40px; color:white; font-family:'Jost'; letter-spacing:3px; text-transform:uppercase; font-size:0.73rem; cursor:pointer; transition:all 0.3s; box-shadow:0 6px 20px rgba(233,30,140,0.2); }
        .a-submit:hover { transform:translateY(-2px); box-shadow:0 10px 28px rgba(233,30,140,0.28); }
        .a-submit:disabled { opacity:0.5; cursor:not-allowed; }
        .a-feedback { margin-top:12px; font-size:0.82rem; color:#2e7d32; }

        /* LIST */
        .a-list { display:grid; gap:14px; animation:fadeIn 0.4s ease; }
        @media(min-width:600px){ .a-list-photos { grid-template-columns:repeat(2,1fr); } }
        @media(min-width:900px){ .a-list-photos { grid-template-columns:repeat(3,1fr); } }
        .a-photo-item { background:rgba(255,255,255,0.7); border:1.5px solid rgba(244,143,177,0.2); border-radius:16px; overflow:hidden; position:relative; }
        .a-photo-item img { width:100%; aspect-ratio:1; object-fit:cover; }
        .a-photo-meta { padding:10px 14px 12px; }
        .a-photo-caption { font-size:0.82rem; color:#6b4c6e; font-style:italic; font-family:'Cormorant Garamond'; }
        .a-del { background:rgba(244,67,54,0.12); border:1px solid rgba(244,67,54,0.2); border-radius:8px; padding:5px 12px; color:#c62828; font-size:0.68rem; letter-spacing:2px; text-transform:uppercase; cursor:pointer; transition:all 0.2s; margin-top:8px; }
        .a-del:hover { background:rgba(244,67,54,0.22); }
        .a-msg-item { background:rgba(255,255,255,0.7); border:1.5px solid rgba(144,202,249,0.28); border-radius:16px; padding:24px; }
        .a-msg-emoji { font-size:1.6rem; margin-bottom:8px; }
        .a-msg-title { font-family:'Cormorant Garamond',serif; font-size:1.2rem; font-style:italic; color:#c2185b; margin-bottom:6px; }
        .a-msg-body { font-family:'Cormorant Garamond',serif; color:#5d4037; line-height:1.7; font-size:1rem; white-space:pre-wrap; }
        .section-header { font-family:'Cormorant Garamond',serif; font-size:1.3rem; font-style:italic; color:#78909c; margin-bottom:16px; }

        /* BACK LINK */
        .back-link { display:inline-block; margin:0 0 24px; color:#90a4ae; font-size:0.68rem; letter-spacing:3px; text-transform:uppercase; text-decoration:none; transition:color 0.2s; }
        .back-link:hover { color:#42a5f5; }
      `}</style>

      <div className="admin-wrap">
        <div className="admin-header">
          <a className="back-link" href="/">← Back to site</a>
          <div className="admin-title">Admin Panel</div>
          <div className="admin-sub">Manage Photos & Messages</div>
        </div>

        <div className="a-tabs">
          {['photos','messages'].map(t => (
            <button key={t} className={`a-tab${tab===t?' active':''}`} onClick={()=>setTab(t)}>
              {t==='photos'?'🖼 Photos':'💌 Messages'}
            </button>
          ))}
        </div>

        {/* ── PHOTOS TAB ── */}
        {tab === 'photos' && <>
          <div className="a-form">
            <div className="a-form-title">Add a Photo</div>
            <form onSubmit={addPhoto}>
              <div className="a-field">
                <label className="a-label">Image URL</label>
                <input className="a-in" type="url" placeholder="https://i.imgur.com/..." value={photoUrl} onChange={e=>setPhotoUrl(e.target.value)} required />
                <p style={{fontSize:'0.68rem',color:'#b0bec5',marginTop:6}}>Tip: upload to <strong>imgur.com</strong> or <strong>imgbb.com</strong> and paste the direct link here.</p>
              </div>
              <div className="a-field">
                <label className="a-label">Caption (optional)</label>
                <input className="a-in" type="text" placeholder="A sweet caption…" value={photoCaption} onChange={e=>setPhotoCaption(e.target.value)} />
              </div>
              <button className="a-submit" type="submit" disabled={loading}>Add Photo ✦</button>
              {photoMsg && <div className="a-feedback">{photoMsg}</div>}
            </form>
          </div>

          <div className="section-header">All Photos ({photos.length})</div>
          <div className={`a-list a-list-photos`}>
            {photos.map(p => (
              <div key={p.id} className="a-photo-item">
                <img src={p.url} alt={p.caption} />
                <div className="a-photo-meta">
                  {p.caption && <div className="a-photo-caption">{p.caption}</div>}
                  <button className="a-del" onClick={()=>deletePhoto(p.id)}>✕ Remove</button>
                </div>
              </div>
            ))}
            {photos.length===0 && <p style={{color:'#b0bec5',fontSize:'0.88rem'}}>No photos yet.</p>}
          </div>
        </>}

        {/* ── MESSAGES TAB ── */}
        {tab === 'messages' && <>
          <div className="a-form">
            <div className="a-form-title">Write a Message</div>
            <form onSubmit={addMessage}>
              <div className="a-field">
                <label className="a-label">Emoji</label>
                <div className="emoji-row">
                  {EMOJIS.map(em => (
                    <button type="button" key={em} className={`emoji-btn${msgEmoji===em?' selected':''}`} onClick={()=>setMsgEmoji(em)}>{em}</button>
                  ))}
                </div>
              </div>
              <div className="a-field">
                <label className="a-label">Title (optional)</label>
                <input className="a-in" type="text" placeholder="A little title…" value={msgTitle} onChange={e=>setMsgTitle(e.target.value)} />
              </div>
              <div className="a-field">
                <label className="a-label">Message</label>
                <textarea className="a-in a-ta" placeholder="Write from the heart…" value={msgBody} onChange={e=>setMsgBody(e.target.value)} required />
              </div>
              <button className="a-submit" type="submit" disabled={loading}>Send Message 💌</button>
              {msgMsg && <div className="a-feedback">{msgMsg}</div>}
            </form>
          </div>

          <div className="section-header">All Messages ({messages.length})</div>
          <div className="a-list">
            {messages.map(m => (
              <div key={m.id} className="a-msg-item">
                <div className="a-msg-emoji">{m.emoji}</div>
                {m.title && <div className="a-msg-title">{m.title}</div>}
                <div className="a-msg-body">{m.body}</div>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:14}}>
                  <span style={{fontSize:'0.65rem',color:'#b0bec5',letterSpacing:2}}>{new Date(m.createdAt).toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'})}</span>
                  <button className="a-del" onClick={()=>deleteMessage(m.id)}>✕ Delete</button>
                </div>
              </div>
            ))}
            {messages.length===0 && <p style={{color:'#b0bec5',fontSize:'0.88rem'}}>No messages yet.</p>}
          </div>
        </>}
      </div>
    </div>
  )
}
