import { RoomHandler } from '../../connector'
import { RABBIT_INIT_REQUEST } from '../sfs-connector-methods'

async function processRabbitInitCards(this: RoomHandler, response: any) {
  this.fireAnimationEvent('table-rabbit-init-cards', null)
}

export default {
  responseHandlers: [
    {
      triggerAction: RABBIT_INIT_REQUEST,
      processMethod: processRabbitInitCards,
    },
  ],
}
