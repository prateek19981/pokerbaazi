import { LobbyConnector, SessionData, TableConnector, TourneyConnector, SfsConnector, connectorConfig, OFCConnector } from '@services'
import { config } from '@config'

interface SFSConnectorInterface {
  [key: number]: SfsConnector
}

type EnvironmentType = {

  lobbyConnector: LobbyConnector | null
  lobbyConnectorOFC: LobbyConnector | null
  ngeMainLobbyConnector: SfsConnector | null
  ngeTourMainLobbyConnector: SfsConnector | null
  sfsConnectors: SFSConnectorInterface

  getLobbyConnector: (sessionData: SessionData) => LobbyConnector
  getLobbyConnectorOFC: (sessionData: SessionData) => LobbyConnector | null
  getTableConnector: (gameType: string, roomId: string, gameId: string, tourneyId: string, lobbyId: string, serverId: string, serverUrl: string) => TableConnector
  getOFCConnector: (gameType: string, roomId: string, gameId: string, tourneyId: string, lobbyId: string, serverId: string, serverUrl: string) => OFCConnector
  getTourneyConnector: (tourneyId: number, serverId: number, serverUrl: string) => TourneyConnector | null
  getSfsConnector: (address: string, zone?: string, useSSL?: boolean) => SfsConnector
  getSfsLobbyConnector: (address: string, zone?: string, useSSL?: boolean) => SfsConnector
  getTourSfsLobbyConnector: (address: string, zone?: string, useSSL?: boolean) => SfsConnector
}

export const Environment: EnvironmentType = {
  lobbyConnector: null,
  lobbyConnectorOFC: null,
  ngeMainLobbyConnector: null,
  ngeTourMainLobbyConnector: null,
  sfsConnectors: { },

  getLobbyConnector: (sessionData: SessionData) => {
    if (!Environment.lobbyConnector && sessionData.SESSION_ID) {
      Environment.lobbyConnector = new LobbyConnector(connectorConfig, sessionData, 'MainLobby')
    } else if (Environment.lobbyConnector && sessionData.SESSION_ID && sessionData.SESSION_ID !== Environment.lobbyConnector.getSession().SESSION_ID) {
      Environment.lobbyConnector.destroy()
      Environment.lobbyConnector = new LobbyConnector(connectorConfig, sessionData, 'MainLobby')
    }
    return Environment.lobbyConnector as LobbyConnector
  },

  getLobbyConnectorOFC: (sessionData: SessionData) => {
    if (!Environment.lobbyConnectorOFC && sessionData.SESSION_ID) {
      Environment.lobbyConnectorOFC = new LobbyConnector(connectorConfig, sessionData, 'MainLobbyOFC')
    } else if (Environment.lobbyConnectorOFC && sessionData.SESSION_ID && sessionData.SESSION_ID !== Environment.lobbyConnectorOFC.getSession().SESSION_ID) {
      Environment.lobbyConnectorOFC.destroy()
      Environment.lobbyConnectorOFC = new LobbyConnector(connectorConfig, sessionData, 'MainLobbyOFC')
    }
    return Environment.lobbyConnectorOFC
  },

  getTableConnector: (gameType: string, roomId: string, gameId: string, tourneyId: string, lobbyId: string, serverId: string, serverUrl: string) =>
    // Note that we're not storing table connector instances here,
    // since this would require to maintain a map of [tableId -> connectorInstance].
    new TableConnector(connectorConfig, Environment.lobbyConnector, gameType, roomId, gameId, tourneyId, lobbyId, serverId, serverUrl)
  ,

  getOFCConnector: (gameType: string, roomId: string, gameId: string, tourneyId: string, lobbyId: string, serverId: string, serverUrl: string) =>
    // Note that we're not storing table connector instances here,
    // since this would require to maintain a map of [tableId -> connectorInstance].
    new OFCConnector(config, Environment.lobbyConnectorOFC, gameType, roomId, gameId, tourneyId, lobbyId, serverId, serverUrl)
  ,

  getTourneyConnector: (tourneyId: number, serverId: number, serverUrl: string) => {
    if (tourneyId && serverId && serverUrl) {
      return new TourneyConnector(connectorConfig, tourneyId, serverId, serverUrl)
    }
    return null
  },

  getSfsConnector: (address: string, zone = config.SFS_SERVER.zone, useSSL = config.SFS_SERVER.useSSL) => {
    if (!Environment.sfsConnectors[address]) {
      Environment.sfsConnectors[address] = new SfsConnector(address, zone, useSSL)
    }
    return Environment.sfsConnectors[address]
  },

  getSfsLobbyConnector: () => {
    if (!Environment.ngeMainLobbyConnector) {
      Environment.ngeMainLobbyConnector = Environment.getSfsConnector(connectorConfig.SFS_SERVER.address)
    }
    return Environment.ngeMainLobbyConnector
  },

  getTourSfsLobbyConnector: () => {
    if (!Environment.ngeTourMainLobbyConnector) {
      Environment.ngeTourMainLobbyConnector = Environment.getSfsConnector(connectorConfig.TOURNAMENT_SFS_SERVER.address, connectorConfig.TOURNAMENT_SFS_SERVER.zone, connectorConfig.TOURNAMENT_SFS_SERVER.useSSL)
    }
    return Environment.ngeTourMainLobbyConnector
  }
}
