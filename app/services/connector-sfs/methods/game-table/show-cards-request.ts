import * as SFS2X from 'sfs2x-api'
import { SHOW_CARDS_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

function showCardsRequest(this:SfsConnector, showCardsList, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      showCardsList: showCardsList,
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(SHOW_CARDS_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

export default {
  requestMethod: showCardsRequest
}
