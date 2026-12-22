'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronRight, House, MessageCircle, Send, X } from 'lucide-react'
import { supportRequest } from './supportApi.js'
import { startSupportPolling } from './supportPolling.js'
import { useChatScroll } from './useChatScroll.js'
import './support-chat.css'

const params = new URLSearchParams(typeof window === 'undefined' ? '' : window.location.search)
const site = params.get('site') || ''
const initialPageUrl = params.get('page') || ''
const storageKey = `mirrorexport:support:${site}`
const isLocalDemo = process.env.NODE_ENV === 'development' && site === 'demo'
  && typeof window !== 'undefined' && ['localhost', '127.0.0.1'].includes(window.location.hostname)

export default function SupportWidget({ preview = false }) {
  const isDemo = preview || isLocalDemo
  const [open, setOpen] = useState(preview)
  const [view, setView] = useState('home')
  const [info, setInfo] = useState(isDemo ? { name: 'Support demo', online: true } : null)
  const [token, setToken] = useState(() => {
    if (isDemo) return ''
    try { return localStorage.getItem(storageKey) || '' } catch (error) {
      console.error('Support chat storage is unavailable:', error)
      return ''
    }
  })
  const [messages, setMessages] = useState([])
  const [category, setCategory] = useState('support')
  const [email, setEmail] = useState('')
  const [body, setBody] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [pollError, setPollError] = useState('')
  const [warning, setWarning] = useState('')
  const messageRevision = useRef(0)
  const pageUrl = useRef(initialPageUrl)
  const refreshMessages = useRef(null)
  const chatScroll = useChatScroll(messages, open && view === 'messages' ? 'messages' : '')
  const latestMessage = messages[messages.length - 1]
  const status = isDemo
    ? 'Preview — not connected'
    : info ? (info.online ? 'Online' : 'Away right now') : 'Connecting…'
  const Heading = preview ? 'h2' : 'h1'

  useEffect(() => {
    if (preview) return undefined
    document.documentElement.classList.add('support-widget-document')
    return () => document.documentElement.classList.remove('support-widget-document')
  }, [preview])

  useEffect(() => {
    if (preview) return undefined
    function receivePage(event) {
      if (event.source !== window.parent || event.data?.type !== 'mirrorexport-chat-page') return
      if (typeof event.data.pageUrl !== 'string' || event.data.pageUrl.length > 2048) return
      try {
        const url = new URL(event.data.pageUrl)
        if (['http:', 'https:'].includes(url.protocol) && url.origin === event.origin && !url.username && !url.password) {
          pageUrl.current = `${url.origin}${url.pathname}`
        }
      } catch {
        pageUrl.current = ''
      }
    }
    window.addEventListener('message', receivePage)
    return () => window.removeEventListener('message', receivePage)
  }, [preview])

  useEffect(() => {
    if (!preview) window.parent.postMessage({ type: 'mirrorexport-chat-size', open }, '*')
  }, [open, preview])

  useEffect(() => {
    if (isDemo || window.parent === window) return
    supportRequest(`/widget/${encodeURIComponent(site)}/installed`, { method: 'POST' })
      .catch((failure) => console.error('Could not report support widget installation:', failure))
  }, [isDemo])

  useEffect(() => {
    if (!open || isDemo) return undefined
    let active = true
    const poller = startSupportPolling(async () => {
      const revision = messageRevision.current
      const [nextInfo, conversation] = await Promise.all([
        supportRequest(`/widget/${encodeURIComponent(site)}`),
        token ? supportRequest(`/widget/${encodeURIComponent(site)}/messages`, { visitorToken: token }) : null,
      ])
      if (active) {
        setInfo(nextInfo)
        if (conversation && revision === messageRevision.current) setMessages(conversation.messages)
        setPollError('')
      }
    }, (failure) => { if (active) setPollError(`Could not refresh chat: ${failure.message}`) })
    refreshMessages.current = poller.refresh
    return () => {
      active = false
      refreshMessages.current = null
      poller.stop()
    }
  }, [open, token, isDemo])

  async function send(event) {
    event.preventDefault()
    if (!body.trim() || busy) return
    chatScroll.follow()
    if (isDemo) {
      setMessages((items) => [...items, { id: crypto.randomUUID(), sender: 'visitor', body: body.trim() }])
      setToken('demo')
      setBody('')
      return
    }
    setBusy(true)
    setError('')
    setWarning('')
    try {
      if (!token) {
        try {
          localStorage.setItem(`${storageKey}:check`, '1')
          localStorage.removeItem(`${storageKey}:check`)
        } catch {
          throw new Error('Enable browser storage for this widget so you can return to your conversation.')
        }
        const data = await supportRequest(`/widget/${encodeURIComponent(site)}/conversations`, {
          method: 'POST', body: { body, category, email, pageUrl: pageUrl.current },
        })
        localStorage.setItem(storageKey, data.token)
        setToken(data.token)
        if (!data.notificationSent) setWarning('Your message was saved, but the support email notification failed.')
      } else {
        const sent = await supportRequest(`/widget/${encodeURIComponent(site)}/messages`, {
          method: 'POST', visitorToken: token, body: { body },
        })
        messageRevision.current += 1
        setBody('')
        if (!sent.notificationSent) setWarning('Your message was saved, but the support email notification failed.')
        refreshMessages.current?.()
      }
      setBody('')
    } catch (failure) {
      setError(failure.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={`support-widget${open ? '' : ' is-closed'}`}>
      {open && (
        <section className={`support-widget-panel${view === 'messages' ? ' is-messages' : ''}`} aria-label="Support conversation">
          <header className="support-widget-hero">
            <div className="support-widget-topbar">
              <span className="support-widget-brand"><img src="/logo.svg" alt="" /><span>{info?.name || 'Support'}<small className="support-widget-status">{!isDemo && <span className={`support-widget-status-dot${info?.online ? ' is-online' : ''}`} aria-hidden="true" />}{status}</small></span></span>
              <button className="support-widget-close" type="button" onClick={() => setOpen(false)} aria-label="Close chat"><X aria-hidden="true" /></button>
            </div>
            {view === 'home'
              ? <Heading><span>Hello there.</span><br />How can we help?</Heading>
              : <Heading>Messages</Heading>}
          </header>

          {view === 'home' ? (
            <div className="support-widget-home">
              {latestMessage && (
                <button className="support-widget-card" type="button" onClick={() => setView('messages')}>
                  <span><strong>Recent message</strong><small>{latestMessage.sender === 'agent' ? (info?.name || 'Support') : 'You'} · {latestMessage.body}</small></span>
                  <ChevronRight aria-hidden="true" />
                </button>
              )}
              <button className="support-widget-card" type="button" onClick={() => setView('messages')}>
                <span><strong>Send us a message</strong><small>{info?.online && !isDemo ? 'We are online' : 'Send a question or feedback'}</small></span>
                <Send aria-hidden="true" />
              </button>
              {isDemo && <p className="support-widget-note">This is a preview. Messages are not sent or saved.</p>}
              {(error || pollError) && <p className="support-error" role="alert">{error || pollError}</p>}
              {warning && <p className="support-error" role="status">{warning}</p>}
            </div>
          ) : (
            <div className="support-widget-conversation">
              <div className="support-widget-messages" aria-live="polite" ref={chatScroll.containerRef} onScroll={chatScroll.onScroll}>
                {!messages.length && <p className="support-widget-note">{isDemo ? 'This is a preview. Messages are not sent or saved.' : 'Replies will appear here when you return in this browser.'}</p>}
                {messages.map((message) => <p className={`support-message ${message.sender}`} key={message.id}>{message.body}</p>)}
              </div>
              <form onSubmit={send}>
                {!token && <>
                  <label>What is this about?
                    <select value={category} onChange={(event) => setCategory(event.target.value)}>
                      <option value="support">Support question</option><option value="feedback">Feedback</option>
                    </select>
                  </label>
                  <label>Email (optional)<input type="email" maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} /></label>
                </>}
                <label>Message<textarea required maxLength={4000} value={body} onChange={(event) => setBody(event.target.value)} /></label>
                {(error || pollError) && <p className="support-error" role="alert">{error || pollError}</p>}
                {warning && <p className="support-error" role="status">{warning}</p>}
                <button className="support-widget-send" disabled={busy || !info} type="submit">{busy ? 'Sending…' : 'Send'} <Send aria-hidden="true" /></button>
              </form>
            </div>
          )}
          <nav className="support-widget-nav" aria-label="Chat navigation">
            <button type="button" className={view === 'home' ? 'is-active' : ''} onClick={() => setView('home')} aria-current={view === 'home' ? 'page' : undefined}><House aria-hidden="true" /><span>Home</span></button>
            <button type="button" className={view === 'messages' ? 'is-active' : ''} onClick={() => setView('messages')} aria-current={view === 'messages' ? 'page' : undefined}><MessageCircle aria-hidden="true" /><span>Messages</span></button>
          </nav>
          <footer className="support-widget-credit">Fueled by <a href="https://mirrorexport.cc" target="_blank" rel="noopener noreferrer">MirrorExport.cc</a></footer>
        </section>
      )}
      {!open && <button className="support-widget-launcher" onClick={() => setOpen(true)} type="button" aria-label="Open support chat"><MessageCircle aria-hidden="true" /></button>}
    </div>
  )
}
