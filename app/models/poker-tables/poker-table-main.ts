import { Instance, detach, flow, types } from 'mobx-state-tree'
import { v4 as uuid } from 'uuid'

import { convertNumberToCommasKLC } from '@utils'
import { MAX_OPEN_TABLES } from '@constants'
import { Sentry } from '@services'
import { config } from '@config'

import { getFirebaseUser } from '../../services/firebase-oauth/react-hooks/firebase-config'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { PokerTableViewModel } from '../poker-tables/poker-table-view'
import { PokerTableViewNewModel } from './poker-table-view-new'

interface PokerTableSettingOptions {
  settingOptions: Array<{title: string, isSelected: boolean}>
  preFlop: Array<{ label: string, value: number, isSelected: boolean }>
  betOptions: Array<{ label: string, value: number, isSelected: boolean }>
}

interface PokerTableThemes {
  backgroundType: 'classic'|'modern'|'futuristic'|'retro'|'theme5'|'theme6'|'theme7'
  backCardType: 'classic'|'fullColor'|'fourColor'|'bigFoot'
  frontCardType: 'classic'|'fullColor'|'fourColor'|'bigFoot'
}

interface PokerTableChatOptions {
  muteSpectator: boolean
  hideChatBubble: boolean
  muteAll: boolean
}

export enum SETTINGS_OPTIONS {
  showHandStrength,
  showStackInBBTourney,
  showStackInBBCashGame,
  muckHand,
  sounds,
  vibration
}

export enum CHAT_OPTIONS {
  muteSpectator,
  hideChatBubble,
  muteAll
}

export const initialListSwitchItems = [
  { title: 'Show Hand Strength', isSelected: false },
  { title: 'Show Stack in BB(Tournaments)', isSelected: false },
  { title: 'Show Stack in BB(Cash games)', isSelected: false },
  { title: 'Muck Hand', isSelected: false },
  { title: 'Sounds', isSelected: true },
  { title: 'Vibration', isSelected: true },
]

export const initialPreFlops = [
  { label: '2X', value: 2, isSelected: true },
  { label: '3X', value: 3, isSelected: false },
  { label: '4X', value: 4, isSelected: false },
]

export const initialBetOptions = [
  { label: '1/2Pot', value: 50, isSelected: true },
  { label: '3/4Pot', value: 75, isSelected: false },
  { label: 'Pot', value: 100, isSelected: false },
]

const EmojiUsedModel = types.model({
  'emojiId-0': 0,
  'emojiId-1': 0,
  'emojiId-2': 0,
  'emojiId-3': 0,
  'emojiId-4': 0,
  'emojiId-5': 0,
  'emojiId-6': 0,
  'emojiId-7': 0,
  'emojiId-8': 0,
  'emojiId-9': 0,
  'emojiId-10': 0,
  'emojiId-11': 0,
  'emojiId-12': 0,
  'emojiId-13': 0,
  'emojiId-14': 0,
  'emojiId-15': 0,
  'emojiId-16': 0,
  'emojiId-17': 0,
  'emojiId-18': 0,
  'emojiId-19': 0,
  'emojiId-20': 0,
  'emojiId-21': 0,
  'emojiId-22': 0,
  counter: 0
})

const ThrowableUsedModel = types.model({
  'emojiId-100': 0,
  'emojiId-101': 0,
  'emojiId-102': 0,
  'emojiId-103': 0,
  'emojiId-104': 0,
  'emojiId-105': 0,
  'emojiId-106': 0,
  'emojiId-107': 0,
  'emojiId-108': 0,
  'emojiId-109': 0,
  counter: 0
})

const RecentlyPlayedCashGamesModel = types.model({
  gameType: types.number,
  smallBlind: types.number,
  bigBlind: types.number
})

const PokerTableSettingsModel = types.model({
  preFlopLabels: types.optional(types.array(types.number), [2, 3, 6]),
  betOptionsLabels: types.optional(types.array(types.number), [25, 50, 75]),
  currentSettings: types.frozen<PokerTableSettingOptions>({
    settingOptions: initialListSwitchItems,
    preFlop: initialPreFlops,
    betOptions: initialBetOptions
  }),
  currentTheme: types.frozen<PokerTableThemes>({
    backgroundType: 'classic',
    backCardType: 'classic',
    frontCardType: 'classic'
  }),
  chatSettings: types.frozen<PokerTableChatOptions>({
    muteSpectator: false,
    hideChatBubble: false,
    muteAll: false
  })
})

const pokerTableMainActions = (self) => ({

  fetchAutoOpenTables: flow(function*() {
    try {
      yield self.env.lobbyConnector.getUserOpenTableList(1)
    } catch (err) {
      console.warn('Could not fetch auto-open table info: ', err)
    }
  }),

  openTable: flow(function*(tableInfo: any) {
    // Check if table instance already exists
    try {
      const sameTable = self.openTables.find(table => ((table.roomId === tableInfo.roomId) || (table.id === tableInfo.id)))
      if (sameTable) return sameTable

      // Check if new table instance can be created
      if (!self.canJoinTables) return null
      // Create new table instance
      const table = tableInfo.newGameEngine ? PokerTableViewNewModel.create(tableInfo) : PokerTableViewModel.create(tableInfo)
      self.openTables.push(table)
      return table

    } catch (e) {
      console.log('main error', e)
    }
  }),

  joinZoomTable: flow(function*(buyInAmount) {
    if (!self.canJoinTables) return null
    if (!self.activeTable) return null
    try {
      let resolver, reject
      const promise = new Promise((resolve, _reject) => { resolver = resolve; reject = _reject })
      Object.keys(self.rootStore.zoomLobbyConnector).forEach(address => {
        self.rootStore.zoomLobbyConnector[address].once('join_similar_table', (data) => {
          resolver(data)
        })
      })

      self.activeTable.c.joinSimilar(buyInAmount)

      const timer = setTimeout(() => {
        reject('Request Timeout')
      }, 10000)
      const tableData = yield promise

      Object.keys(self.rootStore.zoomLobbyConnector).forEach(address => {
        self.rootStore.zoomLobbyConnector[address].removeAllListeners('join_similar_table')
      })
      clearTimeout(timer)

      if (tableData.isJoinSimilartable && tableData.tableName) {
        const tableInfo = {
          roomId: tableData.tableName,
          serverAddress: tableData.serverAddress,
          newGameEngine: true,
          gameId: tableData.miniGameTypeId,
          id: tableData.tableName.replaceAll(' ', '-') + uuid(),
          lobbyId: 11
        }

        const table = PokerTableViewNewModel.create(tableInfo)
        self.openTables.push(table)

        return table
      }
      return null
    } catch (e) {
      Object.keys(self.rootStore.zoomLobbyConnector).forEach(address => {
        self.rootStore.zoomLobbyConnector[address].removeAllListeners('join_similar_table')
      })
      Sentry.log(`Join Similar issue - ${JSON.stringify(e)}`)
      return null
    }
  }),

  joinTable: flow(function*() {
    if (!self.canJoinTables) return null
    if (!self.activeTable) return null
    const tableInfo = yield self.env.lobbyConnector.getSimilarTable(self.activeTable)
    if (tableInfo.success && !tableInfo.data) return null // Sometimes getSimilarTable returns null
    const sameTable = self.openTables.find(table => {
      return ((table.roomId === tableInfo.data.roomId) || (table.id === tableInfo.data.id))
    })
    if (sameTable) return null
    if (tableInfo.success && tableInfo.data) {
      const table = PokerTableViewModel.create(tableInfo.data)
      self.openTables.push(table)
      return table
    }
    return null
  }),

  exitTable: flow(function*(openTable: any = null, quitTable = true) {
    if (!openTable) openTable = self.activeTable
    self.setActiveTable(self.getNextActiveTable(openTable))
    if (quitTable) yield openTable.exit()
    detach(openTable)
    openTable.setWillDestroy(true)
    return null
  }),

  removeTable: flow(function*(openTable: any = null) {
    if (openTable) {
      // Sentry.log('Removing Table : ' + JSON.stringify(openTable))
      self.setActiveTable(self.getNextActiveTable(openTable))
      detach(openTable)
    }
  }),

  clearNotReadyTables: function() {
    self.openTables.forEach(table => {
      if (!table.isReady) {
        self.removeTable(table)
      }
    })
  },

  exitAllTables: flow(function*(quitTable = false) {
    if (self.openTables.length) {
      self.setActiveTable(null)
      if (quitTable) {
        yield Promise.all(self.openTables.map(table => table.exit()))
      }
      self.openTables.forEach(table => detach(table))
      self.openTables.forEach(table => table.setWillDestroy(true))
    }
    return null
  }),

  getNextActiveTable: (currentlyActiveTable: any) => {
    const oldActiveTableIndex = self.openTables.findIndex(table => table === currentlyActiveTable)
    const newActiveTableIndex = Math.max(Math.min(oldActiveTableIndex, self.openTables.length - 2), 0)
    const newOpenTables = self.openTables.filter(table => table !== currentlyActiveTable)
    return newOpenTables.length > newActiveTableIndex ? newOpenTables[newActiveTableIndex] : null
  },

  getNextActiveTableIndex: () => {
    const oldActiveTableIndex = self.openTables.findIndex(table => table.exitInProgress)
    return Math.max(Math.min(oldActiveTableIndex, self.openTables.length - 2), 0)
  },

  setActiveTable: (table) => {
    if (self.activeTable !== table) {
      self.activeTable = table || undefined
      self.openTables.forEach(table => table.setForceActive(false))
    }
  },

  setFocused: (value: boolean) => {
    if (self.isFocused !== value) self.isFocused = value
  },

  setTransitionComplete: (value: boolean) => {
    if (self.isTransitionComplete !== value) self.isTransitionComplete = value
  },

  setJoinSimilarInProgress: (value: boolean) => {
    if (self.isJoinSimilarInProgress !== value) self.isJoinSimilarInProgress = value
  },

  setEventQueueEnabled: (value: boolean) => {
    if (self.isEventQueueEnabled !== value) self.isEventQueueEnabled = value
  },

  setLoadUserTables: (value: boolean) => {
    if (self.loadUserTables !== value) self.loadUserTables = value
  },

  reconnectTables: () => {
    self.openTables.forEach(table => !table.newGameEngine && table.reconnectTable())
  },

  disconnectTables: () => {
    self.openTables.forEach(table => !table.newGameEngine && table.setConnectStatus(-1))
  }

})

const pokerTableMainViews = (self) => ({

  // IMPORTANT: Reactive updates DOESN'T COUNT VALUES!
  // This means that under the hood MobX will invalidate reactive state
  // everytime hideBlocker of any table changes. Even though resulting
  // value is still the same. For example, if we have 3 tables loading:
  // - false false false => false (initial reactive state)
  // - false true false => false (invalidate state)
  // - true true false => false (invalidate state)
  // - true true true => false (invalidate state + reactive update isReady)
  //
  get openTablesRoomIds() {
    return self.openTables.map((table) => table.roomId)
  },

  get isReady() {
    let result = true
    self.openTables.forEach((table: any) => {
      result = result && table.isReady
    })
    return result
  },

  get blocksReady() {
    let result = !!self.openTables.length
    self.openTables.forEach((table: any) => {
      result = result && table.blocksReady
    })
    return result
  },

  get isReconnecting() {
    let result = false
    self.openTables.forEach((table: any) => {
      result = result || table.isReconnecting
    })
    return result
  },

  get isCannotConnect() {
    let result = false
    self.openTables.forEach((table: any) => {
      result = result || table.isCannotConnect
    })
    return result
  },

  get isReplacingTable() {
    let result = false
    self.openTables.forEach((table: any) => {
      result = result || table.isReplacingTable
    })
    return result
  },

  get isJoiningSimilarTable() {
    let result = false
    self.openTables.forEach((table: any) => {
      result = result || table.isJoiningSimilarTable
    })
    return result
  },

  get canJoinTables() { return self.openTables.length < MAX_OPEN_TABLES },

  get hasOpenTables() { return self.openTables.length > 0 },

  get openTableCount() { return self.openTables.length },

  get isBBTourneySelected() {
    return self.pokerTableSettings.currentSettings &&
      self.pokerTableSettings.currentSettings.settingOptions[SETTINGS_OPTIONS.showStackInBBTourney].isSelected
  },

  get isBBCashGameSelected() {
    return self.pokerTableSettings.currentSettings &&
      self.pokerTableSettings.currentSettings.settingOptions[SETTINGS_OPTIONS.showStackInBBCashGame].isSelected
  },

  get isSoundSelected() {
    return self.pokerTableSettings.currentSettings &&
      self.pokerTableSettings.currentSettings.settingOptions[SETTINGS_OPTIONS.sounds].isSelected
  },

  get isShowHandStrengthSelected() {
    return self.pokerTableSettings.currentSettings &&
      self.pokerTableSettings.currentSettings.settingOptions[SETTINGS_OPTIONS.showHandStrength].isSelected
  },

  get isVibrationSelected() {
    return self.pokerTableSettings.currentSettings &&
      self.pokerTableSettings.currentSettings.settingOptions[SETTINGS_OPTIONS.vibration].isSelected
  },

  get isTableExitInProgress() {
    return !!self.openTables.filter(table => table.exitInProgress).length
  },

  get isSpectatorChatMuted() {
    return self.pokerTableSettings.chatSettings && self.pokerTableSettings.chatSettings.muteSpectator
  },

  get isChatBubbleHidden() {
    return self.pokerTableSettings.chatSettings && self.pokerTableSettings.chatSettings.hideChatBubble
  },

  get isChatMuteAll() {
    return self.pokerTableSettings.chatSettings && self.pokerTableSettings.chatSettings.muteAll
  },

  getFormattedBalance(balance: number, bigBlind: number, isTourney: boolean, force = false) {
    if (balance) {
      if ((self.isBBTourneySelected && isTourney) || (self.isBBCashGameSelected && !isTourney) || force) {

        return convertNumberToCommasKLC(
          (balance / bigBlind) || 0,
          false,
          true,
          false
        ) + 'BB'

      } else {
        return convertNumberToCommasKLC(balance, false, true, false)
      }
    } else {
      return '0'
    }
  },
})

const pokerTableMainProps = {
  activeTable: types.maybeNull(types.reference(types.union(PokerTableViewModel, PokerTableViewNewModel))),
  openTables: types.array(types.union(PokerTableViewModel, PokerTableViewNewModel)),
}

const pokerTableMainInstances = () => ({
  isTransitionComplete: false,
  isJoinSimilarInProgress: false,
  isFocused: false,
  isEventQueueEnabled: false,
  loadUserTables: false,

  zoomLobbyName: '',
  zoomLobbyAddress: ''
})

const pokerTableModalProps = {
  pokerTableSettings: types.optional(PokerTableSettingsModel, {}),
  emojiUsed: types.optional(EmojiUsedModel, {}),
  throwableUsed: types.optional(ThrowableUsedModel, {}),
  recentlyPlayedCashGames: types.array(RecentlyPlayedCashGamesModel)
}

const pokerTableSettingsActions = self => ({

  setTableSettings: flow(function*(settingOptions) {

    const tableSetingsListener = (type, event, data) => {
      if (event === 'lobby-table-settings') {
        self.setData(data)
      }
    }

    self.env.lobbyConnector.once('connector', tableSetingsListener)

    const avatarId = Number(self.rootStore.UserStore.personalInformation.avatarImg)
    yield self.env.lobbyConnector.setTableSettings(
      settingOptions[SETTINGS_OPTIONS.muckHand].isSelected,
      settingOptions[SETTINGS_OPTIONS.showHandStrength].isSelected,
      avatarId
    )
    self.env.sfsLobbyConnector.setTableSettings(
      settingOptions[SETTINGS_OPTIONS.muckHand].isSelected,
      settingOptions[SETTINGS_OPTIONS.showHandStrength].isSelected,
      avatarId,
    )
  }),

  saveTableSettings: flow(function*(tableSettings: any) {
    const { settingOptions, preFlop, betOptions } = tableSettings
    self.pokerTableSettings.preFlopLabels = preFlop.map(ele => Number(ele.value))
    self.pokerTableSettings.betOptionsLabels = betOptions.map(ele => Number(ele.value))
    self.pokerTableSettings.currentSettings = tableSettings
    yield self.setTableSettings(settingOptions)
  }),

  saveTableSwitchSettings: flow(function*(settingOptions: any) {
    self.pokerTableSettings.currentSettings.settingOptions = settingOptions
    yield self.setTableSettings(settingOptions)
  }),

  setThemeSettings: (backgroundType: string, frontCardType: string, backCardType: string) => {
    self.pokerTableSettings.currentTheme = { backCardType, backgroundType, frontCardType }
  },

  setChatSettings: (key: string) => {
    self.pokerTableSettings.chatSettings[key] = !self.pokerTableSettings.chatSettings[key]
  },

  setData: (data: any) => {
    if (data) {
      const { autoMuck, showHandStrength } = data
      const oldSettings = self.pokerTableSettings.currentSettings
      const settingOptions = [...oldSettings.settingOptions]

      settingOptions[SETTINGS_OPTIONS.muckHand].isSelected = autoMuck
      settingOptions[SETTINGS_OPTIONS.showHandStrength].isSelected = showHandStrength

      self.pokerTableSettings.currentSettings = { ...oldSettings, settingOptions: [...settingOptions] }
    }
  },

  setUserAvatar: (avatarId: number) => {
    self.openTables.forEach(table => {
      table.setUserAvatar(avatarId)
    })
  },

  setEmojiFrequency: (id) => {
    self.emojiUsed.counter = ++self.emojiUsed.counter
    self.emojiUsed[`emojiId-${id}`] = ++self.emojiUsed[`emojiId-${id}`]
  },

  setThrowableFrequency: (id) => {
    self.throwableUsed.counter = ++self.throwableUsed.counter
    self.throwableUsed[`emojiId-${id}`] = ++self.throwableUsed[`emojiId-${id}`]
  },

  setCashGamesRecentlyPlayedFrequency: (gameType, smallBlind, bigBlind) => {
    const cashGamesItemIndex = self.recentlyPlayedCashGames.findIndex(item => (
      item.gameType === gameType && item.smallBlind === smallBlind && item.bigBlind === bigBlind
    ))
    if (cashGamesItemIndex > -1) {
      self.recentlyPlayedCashGames.splice(cashGamesItemIndex, 1)
    }
    self.recentlyPlayedCashGames.unshift({ gameType, smallBlind, bigBlind })
  }

})

const zoomTableMainActions = (self) => ({

  setZoomLobby: function (name, address) {
    self.zoomLobbyAddress = address
    self.zoomLobbyName = name
  },

  joinZoomLobby: flow(function* (zoomLobbyName, zoomLobbyAddress) {

    const sfsConnector = self.env.getSfsLobbyConnector()
    self.rootStore.setSfsLobbyConnector(sfsConnector)
    // Connecting to Main lobby if it's not connected
    if (!sfsConnector.sfs?.isConnected || !sfsConnector.isConnected) {
      const user = yield getFirebaseUser()
      const firebaseIdToken = yield user.getIdToken(false)
      yield sfsConnector.makeConnectionToServer(user.displayName, firebaseIdToken)
    }

    const zoomLobbyConnector = config.SFS_SERVER.address === zoomLobbyAddress ? sfsConnector : self.env.getSfsConnector(zoomLobbyAddress)
    if (config.SFS_SERVER.address === zoomLobbyAddress && !self.env.sfsConnector[zoomLobbyAddress]) {
      self.env.sfsConnector[zoomLobbyAddress] = sfsConnector
    }
    self.rootStore.setZoomLobbyConnector(zoomLobbyConnector, zoomLobbyAddress)
    if (!zoomLobbyConnector.sfs?.isConnected || !zoomLobbyConnector.isConnected) {
      const loginSuccessListener = async () => {
        await zoomLobbyConnector.joinRoomRequest(zoomLobbyName)
      }
      yield zoomLobbyConnector.makeConnectionToServer(null, null, loginSuccessListener)

    } else {
      yield zoomLobbyConnector.joinRoomRequest(zoomLobbyName)
    }
  }),

  leaveZoomLobby: flow(function* () {
    const roomJoined = self.env.sfsConnector[self.zoomLobbyAddress].sfs.getRoomByName(self.zoomLobbyName)
    if (roomJoined) {
      yield self.env.sfsConnector[self.zoomLobbyAddress].leaveRoomRequest(self.zoomLobbyName)
    }
    self.setZoomLobby('', '')
  }),

  joinZoomGameRequest: flow(function* (buyInAmount, zoomLobbyName = self.zoomLobbyName, serverAddress, reJoin = false, refId = 0) {
    try {
      const currentRoom = self.env.sfsConnector[serverAddress].sfs.getRoomByName(zoomLobbyName)
      if (currentRoom?._isJoined) {
        yield self.env.sfsConnector[serverAddress].joinZoomGameRequest(buyInAmount, zoomLobbyName, reJoin, refId)
      } else {
      // Join the Zoom lobby before sending the request for game table in case of bust out
        const onRoomJoined = ({ roomName }) => {
          if (roomName === zoomLobbyName) {
            self.env.sfsConnector[serverAddress].joinZoomGameRequest(buyInAmount, zoomLobbyName, reJoin, refId)
          }
        }
        self.env.sfsConnector[serverAddress].once('room_joined', onRoomJoined)
        yield self.env.sfsConnector[serverAddress].joinRoomRequest(zoomLobbyName)
      }
    } catch (e) {
      console.log(e, 'Error in Joining game')
    }
  })
})

export const PokerTableMainModel = types
  .model('OpenGameTable')
  .extend(withRootStore)
  .extend(withEnvironment)
  .props(pokerTableMainProps)
  .volatile(pokerTableMainInstances)
  .views(pokerTableMainViews)
  .actions(pokerTableMainActions)
  .props(pokerTableModalProps)
  .actions(pokerTableSettingsActions)
  .actions(zoomTableMainActions)

export interface PokerTableMain extends Instance<typeof PokerTableMainModel> {}
