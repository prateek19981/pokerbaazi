import { LobbyConnector, SessionData, TableConnector, TourneyConnector, SfsConnector, connectorConfig, OFCConnector } from '@services'
import { config } from '@config'

interface SFSConnectorInterface{
  [key:number] : SfsConnector
}
export class Environment {

  lobbyConnector: LobbyConnector
  lobbyConnectorOFC: LobbyConnector
  ngeMainLobbyConnector: SfsConnector
  sfsConnector: SFSConnectorInterface

  constructor() {
    this.sfsConnector = {}
  }

  getLobbyConnector(sessionData: SessionData) {
    if (!this.lobbyConnector && sessionData.SESSION_ID) {
      this.lobbyConnector = new LobbyConnector(connectorConfig, sessionData, 'MainLobby')
    } else if (this.lobbyConnector && sessionData.SESSION_ID && sessionData.SESSION_ID !== this.lobbyConnector.getSession().SESSION_ID) {
      this.lobbyConnector.destroy()
      this.lobbyConnector = new LobbyConnector(connectorConfig, sessionData, 'MainLobby')
    }
    return this.lobbyConnector
  }

  getLobbyConnectorOFC(sessionData: SessionData) {
    if (!this.lobbyConnectorOFC && sessionData.SESSION_ID) {
      this.lobbyConnectorOFC = new LobbyConnector(connectorConfig, sessionData, 'MainLobbyOFC')
    } else if (this.lobbyConnectorOFC && sessionData.SESSION_ID && sessionData.SESSION_ID !== this.lobbyConnectorOFC.getSession().SESSION_ID) {
      this.lobbyConnectorOFC.destroy()
      this.lobbyConnectorOFC = new LobbyConnector(connectorConfig, sessionData, 'MainLobbyOFC')
    }
    return this.lobbyConnectorOFC
  }

  getTableConnector(gameType: string, roomId: string, gameId: string, tourneyId: string, lobbyId: string, serverId: string, serverUrl: string) {
    // Note that we're not storing table connector instances here,
    // since this would require to maintain a map of [tableId -> connectorInstance].
    return new TableConnector(connectorConfig, this.lobbyConnector, gameType, roomId, gameId, tourneyId, lobbyId, serverId, serverUrl)
  }

  getOFCConnector(gameType: string, roomId: string, gameId: string, tourneyId: string, lobbyId: string, serverId: string, serverUrl: string) {
    // Note that we're not storing table connector instances here,
    // since this would require to maintain a map of [tableId -> connectorInstance].
    return new OFCConnector(config, this.lobbyConnectorOFC, gameType, roomId, gameId, tourneyId, lobbyId, serverId, serverUrl)
  }

  getTourneyConnector(tourneyId: number, serverId: number, serverUrl: string) {
    if (tourneyId && serverId && serverUrl) {
      return new TourneyConnector(connectorConfig, tourneyId, serverId, serverUrl)
    }
    return null
  }

  getSfsLobbyConnector() {
    if (!this.ngeMainLobbyConnector) {
      this.ngeMainLobbyConnector = this.getSfsConnector(connectorConfig.SFS_SERVER.address)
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
