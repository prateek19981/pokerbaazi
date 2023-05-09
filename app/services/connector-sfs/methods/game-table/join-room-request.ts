import * as SFS2X from 'sfs2x-api'

import { Logger } from '@baazi-games/rn-services-logger'

import { SfsConnector } from '../../connector'
import { roomManager } from '../../room-manager'

export default function joinRoomRequest(this: SfsConnector, roomName) {
  return new Promise((resolve) => {
    const listeners = {
      success: (evtParams: any) => {
        try {
          listeners.remove()

          Logger.log(`onRoomJoined called - RoomName: ${evtParams.room.name} - Address: ${this.address}`)
          if (evtParams.room !== null && evtParams.room.name !== this.LOBBY_ROOM_NAME) {
            this.emit('room_joined', { roomName: evtParams.room.name })
            if (evtParams.room.name.includes('Lobby_ZOOM_')) {
              this.setJoinedZoomLobbyData(evtParams.room)
            } else {
              roomManager.getRoomUsingRoomId(evtParams.room.name)?.roomHandler.setRoomData(this.sfs, evtParams.room, this.address)
            }
          }
          Logger.info(`onRoomJoined resolve success 1`)
          resolve({ success: true })
          Logger.info(`onRoomJoined resolve success 2`)
        } catch (e) {
          Logger.log(`${JSON.stringify(e)}-${e}- onRoomJoined err`)
          Logger.info(`onRoomJoined resolve failed 1`)
          resolve({ success: false })
          Logger.info(`onRoomJoined resolve failed 2`)
        }
        Logger.log(`onRoomJoined resolve - RoomName: ${evtParams.room.name} - Address: ${this.address}`)
      },

      failure: (evtParams: any) => {
        listeners.remove()

        Logger.log(`join room failure!', ${JSON.stringify(evtParams)}, ${this.address}`)
        this.emit('room_join_error', { ...evtParams, roomName })
        resolve({ success: false, ...evtParams })
      },

      remove: () => {
        this.removeSfsEventListener(SFS2X.SFSEvent.ROOM_JOIN, listeners.success)
        this.removeSfsEventListener(SFS2X.SFSEvent.ROOM_JOIN_ERROR, listeners.failure)
      }
    }

    try {
      Logger.log(`Join Room Request for ${roomName}`)
      this.sfs.addEventListener(SFS2X.SFSEvent.ROOM_JOIN, listeners.success, this)
      this.sfs.addEventListener(SFS2X.SFSEvent.ROOM_JOIN_ERROR, listeners.failure, this)
      // IMPORTANT - Third param in JoinRoomRequest is roomIdToLeave and must always be -1
      // If we don't pass -1, by default it will leave the last joined room which causes issue during our gameplay
      // For more info - http://docs2x.smartfoxserver.com/api-docs/jsdoc/client/JoinRoomRequest.html
      const roomObject = this.sfs.getRoomByName(roomName)
      if (roomObject?.containsUser(this.sfs.mySelf) && roomName.includes('Lobby_ZOOM_')) {
        // Don't do anything user will be able to join another table for this lobby
        // this.sendExtensionRequest(ZOOM_GO_TO_MY_TABLE, null, roomObject))
        resolve({ success: true })
      } else {
        this.sfs.send(new SFS2X.JoinRoomRequest(roomName, null, -1, true))
      }
    } catch (err) {
      Logger.error(err)
    }
  })
}
