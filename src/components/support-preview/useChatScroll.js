import { useLayoutEffect, useRef } from 'react'

export function useChatScroll(messages, conversationKey) {
  const containerRef = useRef(null)
  const followLatest = useRef(true)

  useLayoutEffect(() => {
    followLatest.current = true
  }, [conversationKey])

  useLayoutEffect(() => {
    const container = containerRef.current
    if (container && followLatest.current) container.scrollTop = container.scrollHeight
  }, [messages, conversationKey])

  function onScroll(event) {
    const container = event.currentTarget
    followLatest.current = container.scrollHeight - container.scrollTop - container.clientHeight < 48
  }

  return { containerRef, onScroll, follow: () => { followLatest.current = true } }
}
