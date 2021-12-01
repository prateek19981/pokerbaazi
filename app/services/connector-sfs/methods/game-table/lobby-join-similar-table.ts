import * as SFS2X from 'sfs2x-api'
import { JOIN_SIMILAR_TABLE } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

function processJoinSimilarTable(this: RoomHandler, response) {
  console.log(response)
}

async function joinSimilarTable(this: RoomHandler, buyInAmount) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      buyInAmount
    })
    data.putUtfString('data', params)
    const response: any = await this.emitAsync(
      JOIN_SIMILAR_TABLE, data, [{
        triggerAction: JOIN_SIMILAR_TABLE,
        processMethod: processJoinSimilarTable,
      }],
      10000,
    )
    return response[JOIN_SIMILAR_TABLE]
  } catch (err) {
    console.error(err)
  }
}

export default {
  requestMethod: joinSimilarTable,
}
