import { JOIN_SIMILAR_TABLE } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function joinSimilarTable(this: RoomHandler, buyInAmount) {
  const params = { buyInAmount }
  this.sendExtensionRequest(JOIN_SIMILAR_TABLE, params, this.room)
}

export default {
  requestMethod: joinSimilarTable,
}
