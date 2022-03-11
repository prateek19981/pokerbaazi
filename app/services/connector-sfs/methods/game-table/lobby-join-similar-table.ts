import * as SFS2X from 'sfs2x-api'
import { JOIN_SIMILAR_TABLE } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'
import { Logger } from '../../../logger'

async function joinSimilarTable(this: RoomHandler, buyInAmount) {
  try {
    Logger.addLog(`JoinSimilarTable Request BuyInAmount - ${buyInAmount}`)
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      buyInAmount,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(JOIN_SIMILAR_TABLE, data, this.room))
    Logger.addLog(`Join Similar Request sent`)
  } catch (err) {
    console.error(err)
  }
}

export default {
  requestMethod: joinSimilarTable,
}
