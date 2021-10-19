import * as SFS2X from 'sfs2x-api'
import { LOBBY_ROOM_DETAILS } from '../sfs-connector-methods'

export default async function getRoomDetails(configId) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      id: configId,
    })
    console.log(LOBBY_ROOM_DETAILS, 'sasasa', configId)
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(LOBBY_ROOM_DETAILS, data))
  } catch (err) {
    console.error(err)
  }
}
