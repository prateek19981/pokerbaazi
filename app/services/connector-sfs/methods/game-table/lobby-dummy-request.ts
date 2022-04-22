import { LOBBY_DUMMY_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

export default async function lobbyDummyRequest(this:SfsConnector) {
  this.sendExtensionRequest(LOBBY_DUMMY_REQUEST)
}
