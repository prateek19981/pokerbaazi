import { Logger } from '@baazi-games/rn-services-logger'

class Queue {
  protected items: any[]
  constructor() {
    this.items = []
  }

  _enqueue(item) {
    this.items.push(item)
  }

  _dequeue() {
    return this.items.shift()
  }

  get size() {
    return this.items.length
  }
}

export class AsyncQueue extends Queue {
  private pendingPromise: boolean
  constructor() {
    super()
    this.pendingPromise = false
  }

  enqueue(action, name = '') {
    return new Promise((resolve, reject) => {
      this._enqueue({ action, resolve, reject, name })
      this.dequeue()
    })
  }

  acknowledgement(name = '') {
    Logger.log('Function executed ', name)
    this.pendingPromise = false
    this.dequeue()
  }

  async dequeue() {
    if (this.pendingPromise) return false

    const item = this._dequeue()
    if (!item) return false

    try {
      this.pendingPromise = true
      Logger.log('Executing function ', item.name)
      item.action()
    } catch (e) {
      this.pendingPromise = false
      item.reject(e)
    }
    return true
  }

  flush() {
    Logger.log('Flushing items...', this.items.map(({ name }) => name).join(', '))
    this.items.forEach(item => item.reject(false))
    this.items = []
  }
}
