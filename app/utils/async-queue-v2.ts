import { Logger } from '@services'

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
    Logger.log(`AsyncQueueV2::enqueue - name: ${name}`)
    return new Promise((resolve, reject) => {
      this._enqueue({ action, resolve, reject, name })
      this.dequeue()
    })
  }

  async dequeue() {
    if (this.pendingPromise) return false

    const item = this._dequeue()
    if (!item) return false

    try {
      this.pendingPromise = true
      Logger.log(`AsyncQueueV2::dequeue - item: ${item.name}`)
      // item.action()
      const result = await item.action()
      item.resolve(result)
      Logger.log(`AsyncQueueV2::acknowledgement success - name: ${item.name}`)
    } catch (e) {
      // this.pendingPromise = false
      item.reject(e)
      Logger.log(`AsyncQueueV2::acknowledgement failure - name: ${item.name}`)
    }
    this.pendingPromise = false
    this.dequeue()
    return true
  }

  flush() {
    Logger.log(`AsyncQueueV2::flush - name: ${this.items.map(({ name }) => name).join(', ')}`)
    this.items.forEach((item) => item.reject(false))
    this.items = []
  }
}
