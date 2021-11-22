import { RoomHandler } from '../../connector'
import { ZOOM_GAME_PLAYER_ACTION } from '../sfs-connector-methods'
import * as SFS2X from 'sfs2x-api'
import * as CONSTANTS from '../sfs-connector-methods'

async function zoomUserAction(this:RoomHandler, actionId: number) {
  const data = new SFS2X.SFSObject()
  const params = JSON.stringify({
    actionId,
  })
  data.putUtfString('data', params)
  this.sfs.send(new SFS2X.ExtensionRequest(CONSTANTS.ZOOM_GAME_PLAYER_ACTION, data, this.room))
}

async function processPlayerActions(this: RoomHandler, actions: any) {
  this.fireAnimationEvent('table-zoom-game-user-action', actions)
}

export default {
  requestMethod: zoomUserAction,
  responseHandlers: [
    {
      triggerAction: ZOOM_GAME_PLAYER_ACTION,
      processMethod: processPlayerActions,
    },
  ],
}
