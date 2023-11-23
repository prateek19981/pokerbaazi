import { Logger } from '@baazi-games/rn-services-logger'

const MAX_RETRY_LIMIT = 1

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

export default class AsyncRoomQueue extends Queue {
  private pendingPromise: boolean
  private timer: NodeJS.Timeout | null
  private pendingRequestRoomName: null | string
  private pendingItem: null | any
  constructor() {
    super()
    this.pendingPromise = false
    this.pendingItem = null
    this.timer = null
    this.pendingRequestRoomName = null
  }

  enqueue(action, roomId, retryCount = 0) {
    Logger.log(`Adding join room request for ${roomId} to queue`)
    return new Promise((resolve, reject) => {
      this._enqueue({ action, resolve, reject, roomId, retryCount })
      this.dequeue()
    })
  }

  roomJoinAcknowledgement(roomName: string) {
    Logger.log(this.pendingRequestRoomName, `RoomJoinAcknowledgement`, roomName)
    this.pendingPromise = false
    this.pendingRequestRoomName = null
    if (this.pendingItem) {
      this.pendingItem.resolve()
      this.pendingItem = null
    }
    if (this.timer) clearTimeout(this.timer)
    Logger.log(`roomJoinAcknowledgement done pendingPromise value - ${this.pendingPromise}, Room Joined - ${roomName}`)
    this.dequeue()
  }

  roomJoinAckFailed(err = 'unknown') {
    Logger.log(`RoomJoinAckFailed called`)
    this.pendingPromise = false
    this.pendingRequestRoomName = null
    if (this.pendingItem) {
      if (this.pendingItem.retryCount >= MAX_RETRY_LIMIT || !err.includes('timeout')) this.pendingItem.reject(err)
      this.pendingItem = null
    }
    if (this.timer) clearTimeout(this.timer)
    this.dequeue()
  }

  async dequeue() {
    Logger.log(`Value of pending promise dequeue start - ${this.pendingPromise}`)
    Logger.log(`RoomId - ${this.items
      .map((id) => id?.roomId)
      .join(', ')}\``)
    if (this.pendingPromise) return false

    const item = this._dequeue()
    this.pendingRequestRoomName = item?.roomId
    Logger.log(`Dequeued item -${item?.roomId}`)

    if (!item) return false
    this.pendingItem = item

    try {
      if (this.timer) clearTimeout(this.timer)
      this.timer = setTimeout(() => {
        this.roomJoinAckFailed(`timeout ${item.roomId}`)

        if (item.retryCount < MAX_RETRY_LIMIT) {
          try {
            this._enqueue({ ...item, retryCount: item.retryCount + 1 })
            this.dequeue()
          } catch (e) {
            Logger.log('Error in enqueue: ', e, Date.now())
            this.roomJoinAckFailed(`timeout ${item.roomId}`)
          }
        }
      }, 5000)
      this.pendingPromise = true
      item.action()
    } catch (e) {
      Logger.log('Async Queue Error: ', item.roomId)
      this.roomJoinAckFailed(`Error: ${e} for ${item.roomId}`)
      item.reject(e)
    }

    return true
  }
}

export const joinRoomQueue = new AsyncRoomQueue()
