import { RoomHandler } from './connector'
import { Logger } from '@baazi-games/rn-services-logger'

class JoinedRoom {
  uniquePlayerId: string
  roomId: string
  roomHandler: RoomHandler

  constructor(uniquePlayerId, roomId, roomHandler) {
    this.uniquePlayerId = uniquePlayerId
    this.roomId = roomId
    this.roomHandler = roomHandler
  }

  get lobbyName() {
    return `Lobby_ZOOM_${this.roomHandler?.roomProperties?.configId}`
  }

  get zoomConfigId() {
    return this.roomHandler?.roomProperties?.configId
  }

  get gameType() {
    return this.roomHandler?.roomProperties?.gameType
  }

}

interface JoinedRooms {
  [name: string]: JoinedRoom
}

export class RoomManager {
  private joinedRooms: JoinedRooms = {}
  private static roomManager: RoomManager

  static getInstance() {
    if (!this.roomManager) {
      this.roomManager = new RoomManager()
    }
    return this.roomManager
  }

  getRoomUsingUniquePlayerId (uniquePlayerId) {
    return this.joinedRooms[uniquePlayerId]
  }

  getRoomUsingRoomId (roomId) {
    return Object.values(this.joinedRooms).find(
      value => String(value.roomId) === String(roomId)
    )
  }

  getRoomsUsingZoomConfigId (zoomConfigId) {
    return Object.values(this.joinedRooms).filter(room => String(room.zoomConfigId) === String(zoomConfigId))
  }

  createRoom(uniquePlayerId, roomId, roomHandler) {
    if (!this.joinedRooms[uniquePlayerId]) {
      this.joinedRooms[uniquePlayerId] = new JoinedRoom(uniquePlayerId, roomId, roomHandler)
    }
    return this.joinedRooms[uniquePlayerId]
  }

  deleteRoom(uniquePlayerId) {
    this.joinedRooms[uniquePlayerId] = undefined
    delete this.joinedRooms[uniquePlayerId]
  }

  replaceRoomId(uniquePlayerId, newRoomId) {
    const previousRoom = this.getRoomUsingUniquePlayerId(uniquePlayerId)
    Logger.error('Room Manager replaceRoomId - ', previousRoom.roomId, uniquePlayerId, newRoomId)
    if (previousRoom) {
      previousRoom.roomId = newRoomId
    }
    return previousRoom
  }

  replaceUniquePlayerId(previousUniquePlayerId, newUniquePlayerId) {
    if (this.joinedRooms[previousUniquePlayerId]) {
      this.joinedRooms[previousUniquePlayerId].uniquePlayerId = newUniquePlayerId
      this.joinedRooms[newUniquePlayerId] = this.joinedRooms[previousUniquePlayerId]
      this.deleteRoom(previousUniquePlayerId)
    }
    return this.joinedRooms[newUniquePlayerId]
  }

  getAllRoomKeys() {
    return Object.keys(this.joinedRooms)
  }

  getAllRoomIds() {
    return Object.values(this.joinedRooms).map(room => room.roomId)
  }

  getAllRooms() {
    return Object.values(this.joinedRooms)
  }
}

export const roomManager = RoomManager.getInstance()
