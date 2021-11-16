import { RoomHandler } from '../../connector'
import * as CONSTANTS from '../sfs-connector-methods'
import { ZOOM_GAME_ADVANCE_PLAYER_ACTION } from '../sfs-connector-methods'
import * as SFS2X from 'sfs2x-api'

async function zoomAdvanceUserAction(this:RoomHandler) {
  const roomObject = this.sfs.getRoomByName(this.room._name)
  const data = new SFS2X.SFSObject()
  const params = JSON.stringify({
    actionId: 2,
  })
  data.putUtfString('data', params)
  this.sfs.send(new SFS2X.ExtensionRequest(CONSTANTS.ZOOM_GAME_ADVANCE_PLAYER_ACTION, data, roomObject))
}

async function processPlayerAdvanceActions(this: RoomHandler, actions: any) {
  this.fireAnimationEvent('table-zoom-game-player-advance-action', actions)
}

export default {
  requestHandler: zoomAdvanceUserAction,
  responseHandlers: [
    {
      triggerAction: ZOOM_GAME_ADVANCE_PLAYER_ACTION,
      processMethod: processPlayerAdvanceActions,
    },
  ],
}
