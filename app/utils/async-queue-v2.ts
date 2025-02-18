import { ErrorHandler } from '../services/error-handler'

class Queue {
  protected items: any[]
  constructor() {
    this.items = []
  }

  _enqueue(item: ObjectType) {
    this.items.push(item)
  }

  _dequeue() {
    return this.items.shift()
  }

  get size() {
    return this.items.length
  }
}

export class AsyncQueueV2 extends Queue {
  private pendingPromise: boolean
  constructor() {
    super()
    this.pendingPromise = false
  }

  enqueue(action: FunctionType, name = '') {
    ErrorHandler.addBreadcrumb(`AsyncQueue::enqueue - name: ${name}`)
    return new Promise((resolve, reject) => {
      this._enqueue({ action, resolve, reject, name })
      this.dequeue()
    })
  }

  acknowledgement(name = '') {
    ErrorHandler.addBreadcrumb(`AsyncQueue::acknowledgement - name: ${name}`)
    this.pendingPromise = false
    this.dequeue()
  }

  async dequeue() {
    if (this.pendingPromise) return false

    const item = this._dequeue()
    if (!item) return false

    try {
      this.pendingPromise = true
      ErrorHandler.addBreadcrumb(`AsyncQueue::dequeue - item: ${item.name}`)
      // item.action()
      const result = await item.action()
      item.resolve(result)
    } catch (e) {
      // this.pendingPromise = false
      item.reject(e)
    }
    this.pendingPromise = false
    this.dequeue()
    return true
  }

  flush() {
    ErrorHandler.addBreadcrumb(`AsyncQueue::flush - name: ${this.items.map(({ name }) => name).join(', ')}`)
    this.items.forEach((item) => item.reject(false))
    this.items = []
  }
}
