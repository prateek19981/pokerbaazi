class Queue {
  private items: any[]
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

export default class AsyncQueue extends Queue {
  private pendingPromise: boolean
  constructor() {
    super()
    this.pendingPromise = false
  }

  enqueue(action) {
    return new Promise((resolve, reject) => {
      this._enqueue({ action, resolve, reject })
      this.dequeue()
    })
  }

  async dequeue() {
    if (this.pendingPromise) return false

    const item = this._dequeue()

    if (!item) return false

    try {
      this.pendingPromise = true
      const payload = await item.action(this)
      this.pendingPromise = false
      item.resolve(payload)
    } catch (e) {
      this.pendingPromise = false
      item.reject(e)
    } finally {
      this.dequeue()
    }

    return true
  }
}

export const joinRoomQueue = new AsyncQueue()
