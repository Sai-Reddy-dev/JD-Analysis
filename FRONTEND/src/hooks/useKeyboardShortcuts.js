// hooks/useKeyboardShortcuts.js
// -------------------------------------------------------------
// Registers a map of keyboard shortcuts. Each key is a combo
// string like "ctrl+u" or "escape"; the value is the handler.
// Handles Ctrl/Cmd interchangeably and ignores typing in inputs
// unless the shortcut is explicitly an escape.
// -------------------------------------------------------------

import { useEffect } from 'react'

function isTypingTarget(element) {
  if (!element) return false
  const tag = element.tagName.toLowerCase()
  return tag === 'input' || tag === 'textarea' || element.isContentEditable
}

export function useKeyboardShortcuts(shortcuts) {
  useEffect(() => {
    const handler = (event) => {
      const combo = buildCombo(event)
      const fn = shortcuts[combo]
      if (!fn) return

      // Allow Escape even while typing (to close dialogs); block
      // other shortcuts while typing so we don't hijack input.
      if (isTypingTarget(event.target) && !combo.includes('escape')) return

      event.preventDefault()
      fn(event)
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [shortcuts])
}

function buildCombo(event) {
  const parts = []
  if (event.ctrlKey || event.metaKey) parts.push('ctrl')
  if (event.shiftKey) parts.push('shift')
  if (event.altKey) parts.push('alt')
  parts.push(event.key.toLowerCase())
  return parts.join('+')
}
