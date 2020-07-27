const numbers = ['', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN']

export const sitOutParams = [
  'sitOutAll',
  'sitOutTourney',
  'sitOutNextHand',
  'sitOutNextBB',
  'sitOutCash',
]

export const chatParams = ['userName', 'message', 'chatBubble', 'avatarNumber']
/**
 * Function to convert number to suite value of card
 * @param num
 */

export const inSuites = num => {
  if (num === '11') return 'JACK'
  else if (num === '12') return 'QUEEN'
  else if (num === '13') return 'KING'
  else return 'ACE'
}

/**
 * Function to convert number to words
 * @param num
 */
export function inWords(num) {
  if ((num = num.toString()).length > 9) return 'overflow'
  const n = ('000000000' + num).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/)
  if (!n) {
    // @ts-ignore
    return
  }
  let str = ''
  try {
    // @ts-ignore
    // eslint-disable-next-line eqeqeq
    str += n[1] != 0 ? numbers[Number(n[1])] : ''
    // @ts-ignore
    // eslint-disable-next-line eqeqeq
    str += n[2] != 0 ? numbers[Number(n[2])] : ''
    // @ts-ignore
    // eslint-disable-next-line eqeqeq
    str += n[3] != 0 ? numbers[Number(n[3])] : ''
    // @ts-ignore
    // eslint-disable-next-line eqeqeq
    str += n[4] != 0 ? numbers[Number(n[4])] : ''
    // @ts-ignore
    // eslint-disable-next-line eqeqeq
    str += n[5] != 0 ? (str != '' ? 'and ' : '') + numbers[Number(n[5])] : ''
  } catch (e) {
    console.error('Error at inWords', e)
  }
  return str
}

export function splitCardsUtil(splitCards) {
  if (!splitCards) return null
  const res = []
  splitCards.map(ele => {
    if (ele === 'card_back') {
      const cards = ele.split('_')
      res.push({
        suit: cards[0],
        value: cards[1],
      })
    } else {
      const cards = ele.split('_')
      res.push({
        suit: cards[0].toUpperCase() + 'S',
        value: Number(cards[1]) > 10 ? inSuites(cards[1]) : inWords(cards[1]),
      })
    }
  })
  return res
}

export const getUserCards = data => {
  if (!data) return null
  const res: any = {}
  let resp = []
  try {
    const splitCards = data.split(',')
    splitCards.map((ele, index) => {
      if (ele === 'card_back') {
        const cards = ele.split('_')
        resp.push({
          suit: cards[0],
          value: cards[1],
        })
      } else {
        const cards = ele.split('_')
        resp.push({
          suit: cards[0].toUpperCase() + 'S',
          value: Number(cards[1]) > 10 ? inSuites(cards[1]) : inWords(cards[1]),
        })
        if (index === 2) {
          res.FLOP = resp
          resp = []
        }
        if (index === 3) {
          res.TURN = resp
          resp = []
        }
        if (index === 4) {
          res.RIVER = resp
        }
      }
    })
  } catch (e) {
    console.error(e)
  }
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

export const getTableChips = res => {
  if (!res) return []
  const chipsInfo = []
  for (const value in Object.values(res)) {
    if (res[value].betAmount && res[value].betAmount > 0) {
      chipsInfo.push({
        seatId: Number(res[value].tableIndex),
        amount: res[value].betAmount,
      })
    }
  }
  return chipsInfo
}

function compare(a, b) {
  if (a.seatId < b.seatId) {
    return -1
  }
  if (a.seatId > b.seatId) {
    return 1
  }
  return 0
}

export const getSeatInfo = res => {
  res = res.details
  if (!res) return []
  const seatInfo = []

  function getCaption(res, status) {
    if (status === 1) return 'WaitForBB'
    else if (status === 2) return 'disconnected'
    else if (status === 3) return 'sitOut'
    return null
  }

  for (const value in Object.values(res)) {
    seatInfo.push({
      seatId: Number(res[value].tableIndex),
      betAmount: res[value].tempBetBalance,
      userName: res[value].userName,
      caption:
        res[value].userAction === null
          ? getCaption(res[value], res[value].status)
          : res[value].userAction,
      avatarId: res[value].avatarNumber,
      playerId: res[value].userId,
      // Need to confirm with Java team
      // userChips:0
    })
  }
  return { seatInfoDataList: seatInfo.sort(compare) }
}
export function actionTotalPotResponseHandler(response) {
  if (!response) {
    return {
      totalPotAmount: -1,
    }
  }
  const res: any = {}
  try {
    res.totalPotAmount = response.potAmount
  } catch (e) {
    console.error('Error at actionTotalPotResponseHandler', e)
  }
  return res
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

  const res: any = {}
  try {
    res.seatId = response.tableIndex
    res.lastUserTurnAction = response.actionPerformed
    res.userChips = Number(response.tempBetBalance)
    res.betAmount = response.betAmount
    res.userName = response.userName
  } catch (e) {
    console.error('Error at actionSeatResponseHandler', e)
  }
  return { currentUserActionInfo: res }
}

export function actionAdvanceResponseHandler(response) {
  if (!response) {
    return {
      advanceActionId: null,
      userTurnOptions: {},
    }
  }

  const res: any = {}
  try {
    res.advanceActionId = null
    res.userTurnOptions = {}
  } catch (e) {
    console.error('Error at actionAdvanceResponseHandler', e)
  }
  return res
}
export function timeRemainResponseHandler(response) {
  if (!response) return null
  // If the user gets extra time that will also comes through TimerRemainResponse and in that response, param extraTime will be true
  const res: any = {}
  function getUserTurnOptions() {
    const actionList = response.showList
    const showList = {}
    if (actionList.call) showList['4'] = response.callAmount
    else showList['4'] = null
    if (actionList.fold) showList['7'] = true
    if (actionList.raised) {
      showList['5'] = [actionList.scrollMinVal + '', actionList.scrollMaxVal + '']
    } else showList['5'] = null
    if (actionList.check) showList['3'] = true
    return actionList
  }

  function getTimerName() {
    if (response.extraTime) return 'ExtraTime'
    else if (response.disconnectExtraTime) return 'DisconnectedTime'
    else return 'TurnTime'
  }
  try {
    res.whoseTurn = response.tableIndex + ''
    res.turnTime = response.totalTimerValue
    res.timerName = getTimerName()
    res.timeCounter = response.timeCounter
    if (response.playing) res.userTurnOptions = getUserTurnOptions()
  } catch (e) {
    console.info('Error: ', e, ' at timeRemainResponseHandler')
  }
  return res
}
export const getBestHandOrTableCards = (identifier, response) => {
  let res = []
  try {
    const splitCards =
      identifier === 'bestHandCards'
        ? response.dealerWinCards && response.dealerWinCards.split(',')
        : response.dealerCards && response.dealerCards.split(',')
    res = res.concat(splitCardsUtil(splitCards))
  } catch (e) {
    console.error('Error at getBestHandOrTableCards for', identifier, ':', e)
  }
  return res
}
