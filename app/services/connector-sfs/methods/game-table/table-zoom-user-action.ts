import { RoomHandler } from '../../connector'
import { ZOOM_GAME_PLAYER_ACTION } from '../sfs-connector-methods'

async function zoomUserAction(this:RoomHandler, actionId: number) {
  const params = { actionId }
  this.sendExtensionRequest(ZOOM_GAME_PLAYER_ACTION, params, this.room)
  this.fireAnimationEvent('table-player-zoom-fold', null)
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
