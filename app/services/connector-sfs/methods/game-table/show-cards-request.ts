import * as SFS2X from 'sfs2x-api'
import { SHOW_CARDS_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

function showCardsRequest(this: RoomHandler, showCardsList) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      showCardsList: showCardsList,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(SHOW_CARDS_REQUEST, data, this.room))
  } catch (err) {
    console.error(err)
  }
}

export default {
  requestMethod: showCardsRequest,
}
