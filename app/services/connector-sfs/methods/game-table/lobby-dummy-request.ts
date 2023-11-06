import { LOBBY_EVENT } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

export default async function lobbyDummyRequest(this:SfsConnector) {
  this.sendExtensionRequest(LOBBY_EVENT.DUMMY)
}
