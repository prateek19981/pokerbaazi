/**
 * Function to convert number to suite rank of card.
 * @param rank
 */
export const getRank = (rank: string) => {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else return 'A'
}

/**
 * Function to convert rank to a rank identifier.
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

  splitCards
    .split('~')
    .toString()
    .split(',')
    .forEach(ele => {
      if (ele === 'card_back') {
        res.push('CB')
      } else if (ele === '0' || ele === '1') {
      } else {
        const cards = ele.split('_')
        const suite = getSuite(cards[0])
        const rank = Number(cards[1]) > 10 ? getRank(cards[1]) : cards[1]
        res.push(rank + suite)
      }
    })

  return res
}

export const getDealerSeatId = res => {
  if (!res) return []
  for (const values in Object.values(res)) {
    if (res[values].d === true) {
      return Number(res[values].tableIndex)
    }
  }
  // Shouldn't return null
  // See https://moonshinetechnology.atlassian.net/browse/PB-1456
  return 0
}

export const getSeatInfo = response => {
  response = response.details

  if (!response) return {}
  const seatInfo = {}

  function getCaption(user) {
    if (user.status === 1 || user.status === -1) return 'WaitForBB'
    else if (user.status === 2) return 'disconnected'
    else if (user.isSitOut) return 'sitOut'
    else if (user.userFold) return 'fold'
    else if (user.userAction) return user.userAction.toLowerCase()
    return 'none'
  }

  for (const user in response) {
    const seatId = Number(response[user].tableIndex)

    if (seatId === -1) continue

    const cards = response[user].playersCards
    seatInfo[seatId] = {
      seatId,
      balance: response[user].tempBetBalance,
      userName: response[user].userName,
      caption: getCaption(response[user]),
      avatarId: response[user].avatarNumber,
      playerId: response[user].userId,
      level: response[user].tierLevelName,
      cards: splitCardsUtil(cards),
    }
  }

  return { seatInfoDataList: seatInfo }
}

export function getTableChips(response) {
  if (!response) {
    return []
  }

  const blindsSeatId: any = []
  const bbId: any = {}
  const sbId: any = {}

  if (response.details) {
    for (const values in Object.values(response.details)) {
      if (response.details[values].sb === true) {
        sbId.seatId = Number(response.details[values].tableIndex)
        sbId.amount = Number(response.details[values].betAmount)
        blindsSeatId.push(sbId)
      }

      if (response.details[values].bb === true) {
        bbId.seatId = Number(response.details[values].tableIndex)
        bbId.amount = Number(response.details[values].betAmount)
        blindsSeatId.push(bbId)
      }
    }
  } else {
    sbId.seatId = null
    sbId.amount = 0
    bbId.seatId = null
    bbId.amount = 0
  }
  return blindsSeatId
}

export const flopValueHandler = response => {
  return { flopValue: 'preFlop' }
}

export function getTotalPotInfo(response) {
  if (!response) return {}

  return {
    totalPotAmount: response.potAmount,
  }
}

export function getUserActionDetails(response) {
  if (!response) return {}

  return {
    seatId: Number(response.tableIndex),
    lastUserTurnAction: response.actionPerformed.toLowerCase(),
    balance: Number(response.tempBetBalance),
    betAmount: response.betAmount,
    userName: response.userName,
  }
}

export function getAdvanceActionDetails(response) {
  const { showList, roundMaxBet, tableIndex: seatId } = response || {}
  if (!showList) {
    return {
      // advanceActionId: null,
      userAdvanceTurnOptions: {},
    }
  }
  // console.log(response.userId, "-------------------------------->>>>>>>>>>>>><<<<<<<<<<<<-------------------------------")
  // console.log("getAdvanceActionDetails", JSON.stringify(response))
  const { call, fold, advancedBetDetails } = showList
  return {
    // advanceActionId: null,
    userAdvanceTurnOptions: { roundMaxBet, call, fold, advancedBetDetails, seatId }
  }
}

export function getRemainingTime(response) {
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
      ? response.dealerWinCards && response.dealerWinCards
      : response.dealerCards && response.dealerCards
  const cards = splitCardsUtil(splitCards)
  res = cards ? res.concat(cards) : null

  return res
}

export const getBetChips = res => {
  if (!res) return {}

  return {
    seatId: res.tableIndex,
    betAmount: res.betAmount,
    balance: res.tempBetBalance,
  }
}
