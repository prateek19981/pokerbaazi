import { LobbyConnector, SessionData, TableConnector, TourneyConnector } from '../services/connector-ws'
import { config } from '@config'
import { SfsConnector } from '../services/connector-sfs'

interface SFSConnectorInterface{
  [key:number] : SfsConnector
}
export class Environment {

  lobbyConnector: LobbyConnector
  ngeMainLobbyConnector: SfsConnector
  sfsConnector: SFSConnectorInterface

  constructor() {
    this.sfsConnector = {}
  }

  getLobbyConnector(sessionData: SessionData) {
    if (!this.lobbyConnector && sessionData.SESSION_ID) {
      this.lobbyConnector = new LobbyConnector(config, sessionData)
    } else if (this.lobbyConnector && sessionData.SESSION_ID && sessionData.SESSION_ID !== this.lobbyConnector.getSession().SESSION_ID) {
      this.lobbyConnector.destroy()
      this.lobbyConnector = new LobbyConnector(config, sessionData)
    }
    return this.lobbyConnector
  }

  getTableConnector(gameType: string, roomId: string, gameId: string, tourneyId: string, lobbyId: string, serverId: string, serverUrl: string) {
    // Note that we're not storing table connector instances here,
    // since this would require to maintain a map of [tableId -> connectorInstance].
    return new TableConnector(config, this.lobbyConnector, gameType, roomId, gameId, tourneyId, lobbyId, serverId, serverUrl)
  }

  getTourneyConnector(tourneyId: number, serverId: number, serverUrl: string) {
    if (tourneyId && serverId && serverUrl) {
      return new TourneyConnector(config, tourneyId, serverId, serverUrl)
    }
    return null
  }

  getSfsLobbyConnector() {
    if (!this.ngeMainLobbyConnector) {
      this.ngeMainLobbyConnector = new SfsConnector(config.SFS_SERVER.address)
    }
    return this.ngeMainLobbyConnector
  }

  getSfsConnector(address: string) {
    if (!this.sfsConnector?.[address]) {
      this.sfsConnector[address] = new SfsConnector(address)
    }
    return this.sfsConnector[address]
  }

}
