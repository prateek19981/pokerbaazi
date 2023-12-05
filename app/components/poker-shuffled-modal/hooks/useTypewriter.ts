import { useEffect, useState } from 'react'
/**
 * Simulates writing effect for a given text.
 * @param {string} text - The text to be displayed.
 * @param {number} speed - The speed of typing in milliseconds.
 * @param {number} delay - Starting delay in milliseconds.
 * @returns {string} - The text displayed with typewriting effect.
 */
export const useTypewriter = (text, speed, delay) => {
  const [displayText, setDisplayText] = useState('')

  useEffect(() => {
    let i = 0
    let typingInterval

    const startTyping = () => {
      typingInterval = setInterval(() => {
        if (i < text.length) {
          setDisplayText((prevText) => prevText + text.charAt(i))
          i++
        } else {
          clearInterval(typingInterval)
        }
      }, speed)
    }

    const typingTimeout = setTimeout(startTyping, delay)

    return () => {
      clearInterval(typingInterval)
      clearTimeout(typingTimeout)
    }
  }, [text, speed, delay])

  return displayText
}
