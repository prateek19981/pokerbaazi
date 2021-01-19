import { useCallback, useRef, useState } from 'react'
import { useStores } from '@models'

const fixedMaxRaiseValue = 1000
const blockedUserMessage = 'Please join another table as some one has already joined this table with the same IP address.'

const stateArray = []

const initialStaticGameState = {
  /** @param gameNumberOfSeats: {types.integer} */
  gameNumberOfSeats: 0,

  /** @param gameNumberOfCards: {types.integer} */
  gameNumberOfCards: 0,

  /** @param gameAnonymous: {types.boolean} */
  gameAnonymous: false,
}

const initialState = {

  /** @param gameChips: {PokerTableGameChipsDetailsModel[]} */
  gameChips: [],

  /** @param showPostBlindCheckbox: {types.boolean} */
  showPostBlindCheckbox: false,

  /** @param showTableMessages: {types.boolean} */
  showTableMessages: false,

  /** @param showTableNoBalanceMessage: {types.boolean} */
  showTableNoBalanceMessage: false,

  /** @param showTourneyBreak: {types.boolean} */
  showTourneyBreak: false,

  /** @param showRebuy: {types.boolean} */
  showRebuy: false,

  /** @param showAddOn: {types.boolean} */
  showAddOn: false,

  /** @param showBounty: {types.boolean} */
  showBounty: false,

  /** @param showTourneyWinner: {types.boolean} */
  showTourneyWinner: false,

  /** @param waitingListDetails: {PokerTableWaitingListDetailsModel} */
  waitingListDetails: null,

  /** @param gamePots: {types.integer[]} */
  gamePots: [],

  /** @param userNotes: {PokerTableUserNoteModel[]} */
  userNotes: [],

  /** @param openCards: {types.string[]} */
  openCards: [],

  /** @param gameTotalPotAmount: {types.integer} */
  gameTotalPotAmount: null,

  /** @param isAutoSitout: {types.boolean} */
  isAutoSitout: false,

  /** @param currentBetAmount: {types.number} */
  currentBetAmount: 0,

  /** @param userTurnOptions: {PokerTableUserTurnOptions} */
  userTurnOptions: null,

  /** @param userAdvanceTurnOptions: {PokerTableUserAdvanceTurnOptions} */
  userAdvanceTurnOptions: null,

  /** @param dealSeatId: {types.integer} */
  dealSeatId: null,

  /** @param flopState: {types.string} */
  flopState: null,

  /** @param topUpMessageStatus: {types.number} */
  topUpMessageStatus: null,

  /** @param gameAddOn: {types.boolean} */
  gameAddOn: false,

  /** @param addOnAvailabilityMessage: {types.string} */
  addOnAvailabilityMessage: '',

  /** @param gameTableMessagesDetails: {PokerTableMessagesModel} */
  gameTableMessagesDetails: { },

  /** @param gameTourneyWinnerDetails: {PokerTableTourneyWinnerModel} */
  gameTourneyWinnerDetails: { },

  /** @param gameReBuyDetails: {PokerTableReBuyDetails} */
  gameReBuyDetails: { },

  /** @param gameAddOnDetails: {PokerTableAddOnDetails} */
  gameAddOnDetails: { },

  /** @param gameBountyDetails: {PokerTableBountyDetails} */
  gameBountyDetails: { },

  /** @param isReBuyAllowed: {types.boolean} */
  isReBuyAllowed: false,

  /** @param reBuyAvailabilityMessage: {types.string} */
  reBuyAvailabilityMessage: '',

  /** @param isSitOut: {types.boolean} */
  isSitOut: false,

  /** @param isFold: {types.boolean} */
  isFolded: false,

  /** @param tourneyBreakTimer: {types.number} */
  tourneyBreakTimer: null,

  /** @param gamePostBlind: {types.boolean} */
  gamePostBlind: false,

  /** @param raiseValue: {types.number} */
  raiseValue: 0,

  /** @param minRaiseValue: {types.number} */
  minRaiseValue: 0,

  /** @param maxRaiseValue: {types.number} */
  maxRaiseValue: 1,

}

const tableModelState = {
  sitOutOptions: true,
  gameReBuyAllowed: true,
  gameAutoReBuyAllowed: true,
  gameAutoDoubleReBuyAllowed: true,
  gameAutoAddOnAllowed: true,
  userSeatId: true,
  userSeats: true,
  userSeated: true,
  gameAntiBankingTime: true,
  gameStats: true,
  userProfitLossList: true,
  gameMiniTourney: true,
  gameTourneyStakeDetails: true,
  isAddOnAvailable: true,
  gameLevel: true,
  gameSmallBlind: true,
  gameBigBlind: true,
  handHistory: true,
  chatHistory: true,
  isTopUpAllowed: true,
  topUpAvailabilityMessage: true,
  reserveSeatMessage: true,
  reserveSeatTimer: true,
  reservedSeatId: true,
  gameOptionAutoDoubleReBuyChecked: true,
  gameOptionAutoReBuyChecked: true,
  gameOptionAutoAddOnChecked: true,
  gameOptionRitChecked: true,
  gameOptionStraddleChecked: true,
  gameStraddleAllowed: true,
  gameRitAllowed: true,
  isTopUpSuccess: true,
  isTopUpPending: true,
  gameMinBuyIn: true,
  gameMaxBuyIn: true,
  userStake: true,
  userInGame: true,
  turnSeatId: true,
}

export const useGameState = (table: any, index: number) => {

  if (!stateArray[index]) { stateArray[index] = { ...initialState } }

  const [gameState, setGameState] = useState(stateArray[index])

  const staticGameState = useRef(initialStaticGameState).current

  const store = useStores()

  const setState = useRef((params: any) => {
    if (params) {

      const newGameState = { }
      const newGameModelState = { }

      Object.keys(params).forEach(key => {
        if (key in gameState) newGameState[key] = params[key]

        else if (key in staticGameState) staticGameState[key] = params[key]

        else if (key in tableModelState) newGameModelState[key] = params[key]

        // else console.warn('Not in the states', key)
      })

      if (Object.keys(newGameModelState).length) {
        table.updateModel(newGameModelState)
      }

      if (Object.keys(newGameState).length) {
        stateArray[index] = { ...stateArray[index], ...newGameState }
        setGameState(stateArray[index])
      }

    }
  }).current

  const updateGameState = useCallback((event: string, params: any) => {

    setState(params)

    if (event === 'table-chat-message') {
      table.setChatHistory(params.chatMessage)
    }

    else if (event === 'table-winner') {
      if (table.userSeated && stateArray[index].showPostBlindCheckbox && !table.isTourney) {
        table.postBlind(stateArray[index].gamePostBlind)
      }
    }

    else if (event === 'table-join-seat') {
      table.addUserSeat(params.joinSeat)
    }

    else if (event === 'table-free-seat') {
      table.removeUserSeat(params.seatId)
    }

    else if (event === 'table-reset') {
      const userSeatIndex = table.userInGame ? table.userSeats.findIndex(user => user.seatId === table.userSeatId) : -1
      if (userSeatIndex >= 0) {
        const seats = [...table.userSeats]
        seats[userSeatIndex].cards = []
        table.setUserSeats([...seats])
      }
    }

    else if (event === 'table-bet-chips') {
      if (params.betChipsInfo) {
        const user = params.betChipsInfo.find(user => user.seatId === table.userSeatId)
        if (user) setState({ currentBetAmount: user.amount })

        params.betChipsInfo.forEach(user => {
          const userIndex = table.userSeats.findIndex(userInfo => userInfo.seatId === user.seatId)
          if (userIndex >= 0) {
            table.setUserChips(userIndex, user.balance)
          }
        })

      }
    }

    else if (event === 'table-block-user') {
      table.setReserveSeatMessage(blockedUserMessage)
    }

  }, [table.isReady])

  const setRaiseLabelRange = (min: number, max: number) => {
    setState({
      minRaiseValue: Math.ceil(min),
      maxRaiseValue: Math.ceil(max),
      raiseValue: min
    })
  }

  const validateRaiseValue = (value: number) => {
    if (value < stateArray[index].minRaiseValue) { value = stateArray[index].minRaiseValue }
    else if (value > stateArray[index].maxRaiseValue) { value = stateArray[index].maxRaiseValue }
    else { value = Math.ceil(value) }

    return value
  }

  const getRaiseValueFromSliderValue = (value: number) => {
    const factor = (stateArray[index].maxRaiseValue - stateArray[index].minRaiseValue) / fixedMaxRaiseValue
    const modifiedValue = validateRaiseValue(Math.ceil(factor * value + stateArray[index].minRaiseValue))

    if (modifiedValue === stateArray[index].minRaiseValue || modifiedValue === stateArray[index].maxRaiseValue) {
      return modifiedValue
    }
    return validateRaiseValue(modifiedValue - (modifiedValue % (0.2 * table.gameBigBlind)))
  }

  const getRaiseSliderValue = () => {
    const factor = fixedMaxRaiseValue / (stateArray[index].maxRaiseValue - stateArray[index].minRaiseValue)
    return Math.ceil(factor * (stateArray[index].raiseValue - stateArray[index].minRaiseValue))
  }

  const setRaiseValue = (value: number) => { setState({ raiseValue: value }) }

  const onSliderIncrease = () => {
    const value = validateRaiseValue(Math.ceil(stateArray[index].raiseValue + (0.2 * table.gameBigBlind)))
    setRaiseValue(value)
  }

  const onSliderDecrease = () => {
    const value = validateRaiseValue(Math.floor(stateArray[index].raiseValue - (0.2 * table.gameBigBlind)))
    setRaiseValue(value)
  }

  const onRaisePresetPress = (index: number) => {
    let value
    const { preFlopLabels, postFlopLabels } = store.PokerTables.pokerTableSettings
    if (gameState.flopState === 'preFlop') {
      value = validateRaiseValue(preFlopLabels[index] * table.gameBigBlind)
    } else {
      value = validateRaiseValue((postFlopLabels[index] / 100) * gameState.gameTotalPotAmount)
    }
    setRaiseValue(value)
  }

  const getRaisePresetLabels = () => {
    if (gameState.flopState === 'preFlop') return store.PokerTables.pokerTableSettings.preFlopLabels.map(ele => ele + 'BB')
    else return store.PokerTables.pokerTableSettings.postFlopLabels.map(ele => ele + '%')
  }

  const reset = () => {
    stateArray.splice(0, stateArray.length)
  }

  return {
    gameState,
    staticGameState,
    updateGameState,
    setState,
    setRaiseLabelRange,
    validateRaiseValue,
    setRaiseValue,
    onSliderIncrease,
    onSliderDecrease,
    onRaisePresetPress,
    getRaisePresetLabels,
    getRaiseValueFromSliderValue,
    getRaiseSliderValue,
    reset
  }

}
