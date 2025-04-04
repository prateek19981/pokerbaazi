export class Timer {
  timerId: NodeJS.Timeout
  start: number
  remaining: number
  callback: () => void

  constructor(callback, delay) {
    this.remaining = delay
    this.callback = callback
    this.resume()
  }

  pause() {
    clearTimeout(this.timerId)
    this.timerId = null
    this.remaining -= Date.now() - this.start
  }

  resume() {
    if (this.timerId) {
      return
    }

    this.start = Date.now()
    this.timerId = setTimeout(this.callback, this.remaining)
  }

  clear() {
    clearTimeout(this.timerId)
    this.timerId = null
    this.remaining = 0
  }
}

export const customClearTimeout = (timeout: Timeout): void => {
  if (timeout) {
    clearTimeout(timeout)
  }
}
