import * as SFS2X from 'sfs2x-api'
import { LOBBY_DUMMY_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

export default async function lobbyDummyRequest(this:SfsConnector) {
  try {
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(LOBBY_DUMMY_REQUEST))
  } catch (err) {
    console.error(err)
  }
}
