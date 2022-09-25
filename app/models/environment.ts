import { LobbyConnector, TableConnector, TourneyConnector } from '../services/connector-ws'
import { config } from '@config'
import { SfsConnector } from '../services/connector-sfs'
import { RootStore } from './root-store/root-store'

const ReactotronDev = __DEV__ && require('../services/reactotron').Reactotron
interface SFSConnectorInterface{
  [key:number] : SfsConnector
}
export class Environment {

  reactotron: typeof ReactotronDev
  lobbyConnector: LobbyConnector
  tourneyConnector: TourneyConnector
  sfsMainLobbyConnector: SfsConnector
  sfsConnector: SFSConnectorInterface

  constructor() {
    this.sfsConnector = {}
  }

  getLobbyConnector(sessionData) {
    if (!this.lobbyConnector && sessionData.SESSION_ID) {
      this.lobbyConnector = new LobbyConnector(config, sessionData)
    } else if (this.lobbyConnector && sessionData.SESSION_ID && sessionData.SESSION_ID !== this.lobbyConnector.getSession().SESSION_ID) {
      this.lobbyConnector.destroy()
      this.lobbyConnector = new LobbyConnector(config, sessionData)
    }
    return this.lobbyConnector
  }

  getTableConnector(gameType, roomId, gameId, tourneyId, lobbyId, serverId, serverUrl) {
    // Note that we're not storing table connector instances here,
    // since this would require to maintain a map of [tableId -> connectorInstance].
    return new TableConnector(config, this.lobbyConnector, gameType, roomId, gameId, tourneyId, lobbyId, serverId, serverUrl)
  }

  getTourneyConnector(tourneyId, serverId, serverUrl) {
    if (!this.tourneyConnector) {
      if (tourneyId && serverId && serverUrl) {
        this.tourneyConnector = new TourneyConnector(config, this.lobbyConnector, tourneyId, serverId, serverUrl)
      }
    } else {
      if (tourneyId && serverId && serverUrl) {
        if (
          this.tourneyConnector.tourneyId !== tourneyId ||
          this.tourneyConnector.serverId !== serverId ||
          this.tourneyConnector.serverUrl !== serverUrl
        ) {

          // Disconnect the previous connector
          this.tourneyConnector.disconnect()

          // Create new connector instance
          this.tourneyConnector = new TourneyConnector(config, this.lobbyConnector, tourneyId, serverId, serverUrl)
        }
      }
    }
    return this.tourneyConnector
  }

  getSfsLobbyConnector() {
    if (!this.sfsMainLobbyConnector) {
      this.sfsMainLobbyConnector = new SfsConnector(config.SFS_SERVER.address)
    }
    return this.sfsMainLobbyConnector
  }

  getSfsConnector(address) {
    if (!this.sfsConnector?.[address]) {
      this.sfsConnector[address] = new SfsConnector(address)
    }
    return this.sfsConnector[address]
  }

  async setup(rootStore: RootStore) {
    if (__DEV__) {
      if (!this.reactotron) {
        this.reactotron = new ReactotronDev()
      }
      await this.reactotron.setup(rootStore)
    }
  }

}
