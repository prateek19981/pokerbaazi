import * as SFS2X from 'sfs2x-api'
import { LOBBY_DETAILS } from '../sfs-connector-methods'

export default async function getLobbyDetails(lobbyId) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      lobbyId,
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(LOBBY_DETAILS, data))
  } catch (err) {
    console.error(err)
  }
}
