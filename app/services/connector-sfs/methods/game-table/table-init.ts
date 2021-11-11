import { RoomHandler } from '../../connector'
import { TABLE_INIT_REQUEST } from '../sfs-connector-methods'

async function processTableInit(this:RoomHandler, params) {
  try {
    const gameState: any = {}
    gameState.gameNumberOfSeats = this.roomProperties.maxSize

  } catch (e) {
    console.log(e, 'err')
  }

}

export default {
  responseHandlers: [{
    triggerAction: TABLE_INIT_REQUEST,
    processMethod: processTableInit
  }]
}
