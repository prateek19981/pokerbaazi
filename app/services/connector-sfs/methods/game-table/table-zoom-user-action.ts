import { RoomHandler } from '../../connector'
import { ZOOM_GAME_EVENT } from '../sfs-connector-methods'

async function zoomUserAction(this:RoomHandler, actionId: number) {
  const params = { actionId }
  const hideState = { timestamp: null }

  this.sendExtensionRequest(ZOOM_GAME_EVENT.PLAYER_ACTION, params, this.room)
  this.fireAnimationEvent('table-player-action-hide', hideState)
}

async function processPlayerActions(this: RoomHandler, actions: any) {
  this.fireAnimationEvent('table-zoom-game-user-action', actions)
}

export default {
  requestMethod: zoomUserAction,
  responseHandlers: [
    {
      triggerAction: ZOOM_GAME_EVENT.PLAYER_ACTION,
      processMethod: processPlayerActions,
    },
  ],
}
