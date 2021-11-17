import { HAND_STRENGTH_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function processHandStrengthInfo(this:RoomHandler, response) {

}
export default {
  responseHandlers: [{
    triggerAction: HAND_STRENGTH_REQUEST,
    processMethod: processHandStrengthInfo
  }]
}
