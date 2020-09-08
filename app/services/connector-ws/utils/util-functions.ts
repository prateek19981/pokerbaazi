export const sitOutParams = ['sitOutAll', 'sitOutTourney', 'sitOutNextHand', 'sitOutNextBB', 'sitOutCash']

export const chatParams = ['userName', 'message', 'chatBubble', 'avatarNumber']

/**
 * Function to convert number to suite rank of card
 * @param num
 */
export const inRank = (num: string) => {
  if (num === '11') return 'J'
  else if (num === '12') return 'Q'
  else if (num === '13') return 'K'
  else return 'A'
}

/**
 * Function to convert rank to identifier
 * @param suite
 */
function getSuite(suite: string) {
  if (suite === 'heart') return 'H'
  else if (suite === 'spade') return 'S'
  else if (suite === 'club') return 'C'
  else return 'D'
}

export function splitCardsUtil(splitCards) {
  if (!splitCards) return null

  const res = []
  splitCards.map(ele => {
    if (ele === 'card_back') {
      const cards = ele.split('_')
      res.push('CB')
    } else {
      const cards = ele.split('_')
      const suite = getSuite(cards[0])
      const rank = Number(cards[1]) > 10 ? inRank(cards[1]) : cards[1]
      res.push(rank + suite)
    }
  })
  return res
}

export const getUserCards = data => {
  if (!data) return null
  const res: any = {}
  let resp = []

  const splitCards = data.split(',')
  splitCards.map((ele, index) => {
    if (ele === 'card_back') {
      const cards = ele.split('_')
      resp.push('CB') // CB = Card_BACK
    } else {
      const cards = ele.split('_')
      const suite = getSuite(cards[0])
      const rank = Number(cards[1]) > 10 ? inRank(cards[1]) : cards[1]
      resp.push(rank + suite)
      if (index === 2) {
        res.flop = resp
        resp = []
      }
      if (index === 3) {
        res.turn = resp
        resp = []
      }
      if (index === 4) {
        res.river = resp
      }
    }
  })

  return { dealerCards: res }
}

export const getDealer = res => {
  if (!res) return []
  for (const values in Object.values(res)) {
    if (res[values].d === true) {
      return Number(res[values].tableIndex)
    }
  }
  return null
}

export const getSeatInfo = res => {
  res = res.details
  if (!res) return []
  const seatInfo = []

  function getCaption(res, status) {
    if (status === 1) return 'waitingForBB'
    else if (status === 2) return 'disconnected'
    else if (status === 3) return 'sittingOut'
    return null
  }

  for (const value in Object.values(res)) {
    const cards = res[value].playersCards && res[value].playersCards.split(',')
    seatInfo.push({
      seatId: Number(res[value].tableIndex),
      betAmount: res[value].tempBetBalance,
      userName: res[value].userName,
      caption: res[value].userAction === null ? getCaption(res[value], res[value].status) : res[value].userAction,
      avatarId: res[value].avatarNumber,
      playerId: res[value].userId,
      level: res[value].tierLevelName,
      cards: splitCardsUtil(cards),
    })
  }

  return { seatInfoDataList: seatInfo }
}

export function actionTotalPotResponseHandler(response) {
  if (!response) {
    return {
      totalPotAmount: -1,
    }
  }

  return {
    totalPotAmount: response.potAmount,
  }
}

export function actionSeatResponseHandler(response) {
  if (!response) {
    return {
      currentUserActionInfo: {
        seatId: -1,
        lastUserTurnAction: null,
        userChips: -1,
        betAmount: -1,
        userName: null,
      },
    }
  }

  return {
    currentUserActionInfo: {
      seatId: response.tableIndex,
      lastUserTurnAction: response.actionPerformed,
      userChips: Number(response.tempBetBalance),
      betAmount: response.betAmount,
      userName: response.userName,
    },
  }
}

export function actionAdvanceResponseHandler(response) {
  if (!response) {
    return {
      advanceActionId: null,
      userTurnOptions: {},
    }
  }

  return {
    advanceActionId: null,
    userTurnOptions: {},
  }
}

export function timeRemainResponseHandler(response) {
  if (!response) return null
  const res: any = {}

  function getUserTurnOptions() {
    const actionList = response.showList
    const showList: any = {}
    showList.callAmount = response.callAmount
    showList.fold = actionList.fold
    showList.check = actionList.check
    if (actionList.raised) {
      showList.raised = { min: actionList.scrollMinVal, max: actionList.scrollMaxVal }
    } else showList.raised = null
    return showList
  }

  function getTimerName() {
    if (response.extraTime) return 'ExtraTime'
    else if (response.disconnectExtraTime) return 'DisconnectedTime'
    else return 'TurnTime'
  }

  res.seatId = response.tableIndex + ''
  res.totalValue = response.totalTimerValue
  res.timerName = getTimerName()
  res.time = response.timeCounter
  if (response.playing) res.userTurnOptions = getUserTurnOptions()

  return res
}

export const getBestHandOrTableCards = (identifier, response) => {
  let res = []
  const splitCards =
    identifier === 'bestHandCards'
      ? response.dealerWinCards && response.dealerWinCards.split(',')
      : response.dealerCards && response.dealerCards.split(',')
  const cards = splitCardsUtil(splitCards)
  res = cards ? res.concat(cards) : null

  return res
}
