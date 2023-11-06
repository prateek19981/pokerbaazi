import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function joinSimilarTable(this: RoomHandler, buyInAmount: null | number) {
  const params = buyInAmount ? { buyInAmount } : null
  this.sendExtensionRequest(TABLE_EVENT.JOIN_SIMILAR_TABLE, params, this.room)
}

export default {
  requestMethod: joinSimilarTable,
}
