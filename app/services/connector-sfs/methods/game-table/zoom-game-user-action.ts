import { RoomHandler } from '../../connector'
import { ZOOM_GAME_PLAYER_ACTION } from '../sfs-connector-methods'

async function processPlayerActions(this: RoomHandler, actions: any) {
  this.fireAnimationEvent('table-zoom-game-user-action', actions)
}

export default {
  responseHandlers: [
    {
      triggerAction: ZOOM_GAME_PLAYER_ACTION,
      processMethod: processPlayerActions,
    },
  ],
}
