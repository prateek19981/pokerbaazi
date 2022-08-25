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

export default class AsyncQueue extends Queue {
  private pendingPromise: boolean
  private timer: NodeJS.Timeout
  constructor() {
    super()
    this.pendingPromise = false
    this.timer = null
  }

  enqueue(action, roomId) {
    Logger.log(`Adding join room request for ${roomId} to queue`)
    return new Promise((resolve, reject) => {
      this._enqueue({ action, resolve, reject, roomId })
      this.dequeue()
    })
  }

  async dequeue() {
    Logger.log(`Value of pending promise dequeue start - ${this.pendingPromise}`)
    Logger.log(`RoomId - ${this.items
      .map((id) => id?.roomId)
      .join(', ')}\``)
    if (this.pendingPromise) return false

    const item = this._dequeue()
    Logger.log(`Dequeued item -${item?.roomId}`)

    if (!item) return false

    try {
      // TODO: REMOVE THIS ONCE JOIN ROOM RESOLVED PROMISE NOT REACHING HERE
      this.timer = setTimeout(() => {
        item.reject(new Error('Timeout'))
      }, 5000)
      this.pendingPromise = true
      const payload = await item.action()
      Logger.log(`Request success for roomId in dequeue - ${item.roomId}`)
      this.pendingPromise = false
      clearTimeout(this.timer)
      item.resolve(payload)
      Logger.log(`Item resolved for roomId - ${item.roomId} - ${this.pendingPromise}`)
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
