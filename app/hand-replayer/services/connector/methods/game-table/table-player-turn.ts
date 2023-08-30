import { Connector } from '../../connector'
import { PLAYER_TURN } from '../connector-methods'

async function processPlayerTurn(this: Connector, params: any) {
  this.fireAnimationEvent('table-player-show-turn', { seatId: params.seatId }, false)
}

const resetTableData = {
  responseHandlers: [
    {
      triggerAction: PLAYER_TURN,
      processMethod: processPlayerTurn,
    },
  ],
}

export default resetTableData
