import { RoomHandler } from '../../connector'
import { ZOOM_GAME_ADVANCE_PLAYER_ACTION } from '../sfs-connector-methods'

async function processPlayerAdvanceActions(this: RoomHandler, actions: any) {
  this.fireAnimationEvent('table-zoom-game-player-advance-action', actions)
}

export default {
  responseHandlers: [
    {
      triggerAction: ZOOM_GAME_ADVANCE_PLAYER_ACTION,
      processMethod: processPlayerAdvanceActions,
    },
  ],
}
