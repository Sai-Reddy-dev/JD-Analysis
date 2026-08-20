// utils/clipboard.js
// -------------------------------------------------------------
// Small helper for copying text to the clipboard. Centralized so
// every Copy button uses the same fallback behavior.
// -------------------------------------------------------------

export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}
