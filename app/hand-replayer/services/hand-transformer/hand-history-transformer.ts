import { cloneDeep } from 'lodash'

import { ACTIVE_AVATAR, GAME_ID, NUMBER_OF_CARDS } from '@constants'
import { GameEvent, HandHistory, RoomProperty, RoundStartIndex, TableCards, UserSeat } from '../../typings'
import { Logger, modifyCardsValue } from '../../utils'
import { formatAction, formatCard, getGameId, getRITCards } from '../../views/replayer/utils'
import { HandHistotyEvents } from './hand-history-events'

const PLAYER_TURN_DELAY = 2000
const INITIAL_ACTIONS_DELAY = 400
const DELAY_BETWEEN_TURNS = 200

function constructEvent(event: string, params: any, delay = 1000) {
  return { cmd: event, params, delay }
}

function constructSeatInfoEvent(playersInfo: any, winner = false) {
  const seatResponseDataList: any = []

  Object.values(playersInfo).forEach((p: any) => {
    const userChips = winner ? ((p.startingChips || 0) + (p.winningAmount || 0)) : p.chips
    const caption = winner && p.isMuck ? 'Muck' : 'Inuse'

    seatResponseDataList.push({
      seatId: p.seatId,
      caption,
      userChips,
      betAmout: p.betAmount,
      userName: p.username,
      lastAction: formatAction(p.lastAction) ?? null,
      isPlaying: true,
    })
  })

  return constructEvent(HandHistotyEvents.SEAT_INFO, { seatResponseDataList, isGameStarted: true }, 0)
}

function constructDealerChatEvent(dealerMessage: string) {
  return constructEvent(HandHistotyEvents.DEALER_CHAT, { dealerMessage }, 0)
}

function constructPlayerTurn(seatId: number) {
  return constructEvent(HandHistotyEvents.PLAYER_TURN, { seatId }, PLAYER_TURN_DELAY)
}

function constructSeatEvent({ seatId, caption, userChips, betAmout, userName, lastAction, currentActionChips, delay = 0 }: any) {
  return constructEvent(
    HandHistotyEvents.SEAT,
    {
      seatId,
      caption: formatAction(caption),
      userChips,
      betAmout,
      userName,
      lastAction: formatAction(lastAction),
      isPlaying: true,
      currentActionChips,
    },
    delay,
  )
}

function constructPotInfoEvent({ totalPotAmount, potAmountList = [], isRoundEnd = false, splashDetails, delay }: any) {
  return constructEvent(HandHistotyEvents.POT_INFO, {
    totalPotAmount,
    potAmountList,
    potAmountListRit: null,
    isRoundEnd,
    splashDetails
  }, delay)
}

function constructDealerCardsEvent(dealerCards: any, dealerCardsRit = {}, delay = 2000) {
  // rit needs more delay
  delay = Object.keys(dealerCardsRit).length > 0 ? 3000 : delay
  return constructEvent(HandHistotyEvents.DEALER_CARDS, { dealerCards, dealerCardsRit }, delay)
}

function constructGameStartEvents(handHistory: any, currentUser: string) {
  const sbUsername = handHistory?.roundDetails?.preFlop?.[0]?.username
  const bbUsername = handHistory?.roundDetails?.preFlop?.[1]?.username
  const splashDetails = handHistory?.splashDetails
  let dealerSeatId = -1
  let smallBlindSeatId = -1
  let bigBlindSeatId = -1

  let appUser = null

  handHistory.playerDetails.forEach((p: any) => {
    if (p.username === currentUser) {
      appUser = p
    }

    // small blind
    if (p.username === sbUsername) {
      smallBlindSeatId = p.seatId
    }

    // big blind
    if (p.username === bbUsername) {
      bigBlindSeatId = p.seatId
    }

    // BTN is dealer
    if (p.userPosition === 'BTN') {
      dealerSeatId = p.seatId
    }
  })

  // if 2 player then sb is delaer otherwise BTN is dealer
  if (dealerSeatId === -1) {
    dealerSeatId = smallBlindSeatId
  }

  const event = constructEvent(HandHistotyEvents.START, {
    dealerSeatId,
    smallBlindSeatId,
    bigBlindSeatId,
    straddleSeatId: -1,
    splashDetails
  })
  return { event, appUser }
}

function constructHoleCardEvents(appUser: any) {
  let playerCards: any[] = []
  // user hole cards
  if (appUser) {
    const { holeCards } = appUser
    if (Array.isArray(holeCards)) {
      playerCards = holeCards.map((p) => formatCard(p))
    }
  }

  return constructEvent(HandHistotyEvents.HOLE_CARDS, { holeCards: playerCards })
}

function getPlayersInfo(players: any[], currentUser: string, userAvatarId: number, activeAvatar: ACTIVE_AVATAR, avatarExternalImage: string) {
  const obj = {}

  players.forEach((e: any) => {
    e.seatId-- // decrease seatId by 1 to make it 0 index
    e.avatarId = e.username === currentUser ? userAvatarId : e.seatId
    e.activeAvatar = e.username === currentUser ? activeAvatar : ACTIVE_AVATAR.INTERNAL
    e.avatarExternalImage = e.username === currentUser ? avatarExternalImage : ''

    const startingChips = parseFloat(e.startingChips)
    obj[e.username] = {
      username: e.username,
      seatId: e.seatId,
      chips: startingChips,
      startingChips,
      betAmount: 0,
      avatarId: e.avatarId,
      activeAvatar: e.activeAvatar,
      avatarExternalImage: e.avatarExternalImage,
      winningAmount: parseFloat(e.winningAmount),
      isMuck: e.isMuck
    }
  })

  return obj
}

function constructShowHoleCardsEvent(playerDetails: any[]) {
  const userCardListMap = {}
  playerDetails.forEach((p: any) => {
    if (!p.isMuck && p.cardFlip && p?.holeCards?.length > 0) {
      userCardListMap[p.seatId + 1] = p.holeCards.map((q: any) => formatCard(q))
    }
  })

  return constructEvent(HandHistotyEvents.SHOW_HOLE_CARDS, { userCardListMap }, 500)
}

function constructWinnerInfoEvent(handHistory: any) {
  const winnerList: any[] = []

  handHistory.playerDetails.forEach((p: any, index: number) => {
    const winner = p.handRank?.find((p: any) => p?.isWin)
    if (winner || p.winningAmount > 0) {
      const handInfo = p.handRank?.[0]?.rank
      const ritInfo = p.handRank?.[1]?.rank

      const info = {
        playerName: p.username,
        index,
        actualWinAmount: p.winningAmount,
        userBestHand: {
          handRank: handInfo,
          handInfo,
          ritInfo,
        },
      }
      winnerList.push(info)
    }
  })

  const winnerData = {
    potAmount: handHistory.totalPot,
    potAmountAfterRake: handHistory.totalPot, // Todo: get pot amount after rake
    winnerDetails: {
      winnerList,
    },
  }

  return constructEvent(HandHistotyEvents.WINNER_INFO, {
    rit: handHistory.hasRit,
    winnerDataList: [winnerData],
  })
}

function constructUserActionEvents(
  playersInfo: any,
  player: any,
  action: any,
  potAmount: number,
  flop = '',
  hideTimer = false,
  delay = 0
) {
  const events: any[] = []

  let currentActionChips = parseFloat(action.amount) // for call action

  // for raise
  if (['RAISE', 'RAISED', 'ALLIN'].includes(action.userAction)) {
    currentActionChips = action.amount - player.betAmount
  }

  const lastAction = player.lastActionFlop === flop ? player.lastAction : undefined

  player.chips -= currentActionChips
  player.betAmount += currentActionChips
  player.lastAction = action.userAction
  player.actionChips = currentActionChips
  player.lastActionFlop = flop
  potAmount += currentActionChips

  if (!hideTimer) {
    events.push(constructPlayerTurn(player.seatId))
  }

  events.push(
    constructSeatEvent({
      seatId: player.seatId,
      caption: action.userAction,
      userChips: player.chips,
      userName: action.username,
      betAmout: player.betAmount,
      currentActionChips,
      lastAction,
      delay
    }),
  )

  events.push(constructPotInfoEvent({ totalPotAmount: potAmount, delay: DELAY_BETWEEN_TURNS }))
  events.push(constructSeatInfoEvent(playersInfo))
  return { events, potAmount }
}

function checkForReturnChipsEvent(actions: any[], playersInfo: any) {
  if (actions.length > 0 && actions[actions.length - 1].userAction === 'FOLD') {
    for (let i = actions.length - 1; i >= 0; i--) {
      const a = actions[i]
      if (!['FOLD', 'RAISE', 'RAISED'].includes(a.userAction)) {
        break
      }

      // return chips to player
      if (['RAISE', 'RAISED'].includes(a.userAction)) {
        const player = playersInfo[a.username]

        const previousActionBetAmount = playersInfo?.[actions?.[i - 1]?.username]?.actionChips ?? 0
        const returnChipsValue = player.actionChips - (player.betAmount - previousActionBetAmount)
        player.chips += returnChipsValue // revert player chips
        player.betAmount -= returnChipsValue // revert bet amount

        const seatEvent = constructSeatEvent({
          seatId: player.seatId,
          caption: 'Inuse',
          userChips: player.chips,
          userName: a.username,
          betAmout: 0,
          lastAction: 'Raise',
          currentActionChips: 0,
        })

        return { seatEvent, returnAmount: returnChipsValue }
      }
    }
  }

  return {}
}

function constructFlopEvents(actions: any, playersInfo: any, potAmount: any, flop: string) {
  const events: any[] = []

  let pot = potAmount

  actions?.forEach((action: any) => {
    const player = playersInfo[action.username]
    const obj = constructUserActionEvents(playersInfo, player, action, pot, flop)
    pot = obj.potAmount
    events.push(...obj.events)
  })

  const chipsReturn = checkForReturnChipsEvent(actions, playersInfo)
  if (chipsReturn.seatEvent) {
    events.push(chipsReturn.seatEvent)
    pot -= chipsReturn.returnAmount
  }

  // round end
  events.push(constructPotInfoEvent({ totalPotAmount: pot, potAmountList: [pot], isRoundEnd: true }))
  return { events, potAmount: pot, potAmountList: [pot] }
}

const getUserSeats = (players: any[], currentUser: string) => {
  const userSeats: UserSeat[] = []
  let userSeatId = -1

  players.forEach((e: any) => {
    if (e.username === currentUser) {
      userSeatId = e.seatId
    }
    userSeats.push({
      seatId: e.seatId,
      avatarId: e.avatarId,
      activeAvatar: e.activeAvatar,
      avatarExternalImage: e.avatarExternalImage,
      username: e.username,
      stake: e.startingChips,
      state: 'none',
      cards: [],
    })
  })

  return { userSeats, userSeatId }
}

const filterPreFlop = (preflop: any[]): {initialActions: any[], preFlopActions: any[]} => {
  const initialActions: string[] = []
  const preFlopActions: string[] = []

  preflop.forEach((action) => {
    const userAction = action?.userAction
    const amount = action?.amount

    if (!userAction || (userAction === 'OTHER' && amount == 0)) {
      return
    }

    if (['SB', 'BB', 'STRADDLE', 'POSTBB'].includes(userAction)) {
      initialActions.push(action)
    } else {
      preFlopActions.push(action)
    }

  })

  return { initialActions, preFlopActions }
}

const getInitialPotAmount = (playersInfo: any, ante: any) => {
  let potAmount = 0
  if (ante) {
    Object.values(playersInfo).forEach((p: any) => {
      const chips = p.chips
      let amount = parseFloat(ante)
      if (ante > chips) {
        amount = chips
      }

      p.chips -= amount
      potAmount += amount
    })
  }
  return potAmount
}

const getNumberOfSeats = (playersInfo: any) => {
  let seatId = -1
  Object.values(playersInfo).forEach((p: any) => {
    if (p.seatId > seatId) {
      seatId = p.seatId
    }
  })

  return seatId > 5 ? 8 : 6
}

export const transformHandHistory = (history: any, username = '', userAvatarId = 1, activeAvatar = ACTIVE_AVATAR.INTERNAL, avatarExternalImage = ''): HandHistory => {
  const handHistory = cloneDeep(history)
  const { handId, numberOfHoleCards, smallBlind, bigBlind, ante, splashDetails } = handHistory
  let { communityCards } = handHistory
  const events: GameEvent[] = []
  const roundStartIndex: RoundStartIndex = {
    PREFLOP: 0,
    FLOP: -1,
    TURN: -1,
    RIVER: -1,
    SHOWDOWN: -1,
    WINNER: -1,
  }

  const tableCards: TableCards = {}
  const playersInfo = getPlayersInfo(handHistory.playerDetails, username, userAvatarId, activeAvatar, avatarExternalImage)
  let potAmount = 0
  let potAmountList: number[] = []

  Logger.info('Transform hand history events for hand id', handId)
  Logger.log('Transform hand history events for hand history', JSON.stringify({ handHistory }))

  events.push(constructDealerChatEvent(`\nNew Hand: #${handId}`))
  potAmount = getInitialPotAmount(playersInfo, ante)
  events.push(constructPotInfoEvent({ totalPotAmount: potAmount, potAmountList, isRoundEnd: false, splashDetails }))
  events.push(constructSeatInfoEvent(playersInfo))

  function pushFlopEvents(flopActions: any, flopTitle: string, tableCards?: any) {
    const isPreflop = flopTitle === 'PREFLOP'
    if (!isPreflop) {
      roundStartIndex[flopTitle] = events.length
    }

    events.push(constructSeatInfoEvent(playersInfo))
    events.push(constructPotInfoEvent({ totalPotAmount: potAmount, potAmountList, isRoundEnd: !isPreflop, delay: 0, splashDetails }))

    if (tableCards) {
      const cloneTableCards = cloneDeep(tableCards)
      events.push(constructDealerCardsEvent(cloneTableCards))
    }

    if (flopActions?.length) {
      const actionEvent = constructFlopEvents(flopActions, playersInfo, potAmount, flopTitle)
      potAmount = actionEvent.potAmount
      potAmountList = actionEvent.potAmountList
      events.push(...actionEvent.events)
    }
    // reset players bet amount at end of round
    Object.keys(playersInfo).forEach((p: any) => (playersInfo[p].betAmount = 0))
  }

  // game start events
  const { appUser, event: gameStartEvent } = constructGameStartEvents(handHistory, username)
  events.push(gameStartEvent)

  const { initialActions, preFlopActions } = filterPreFlop(cloneDeep(handHistory.roundDetails?.preFlop))

  initialActions.forEach(action => {
    const actionEvent = constructUserActionEvents(playersInfo, playersInfo[action.username], action, potAmount, 'PREFLOP', true, INITIAL_ACTIONS_DELAY)
    potAmount = actionEvent.potAmount
    events.push(...actionEvent.events)
  })

  potAmountList = [potAmount]

  // hole cards event to be triggered after initial actions (sb, bb, straddle and post_bb)
  const holeCardEvent = constructHoleCardEvents(appUser)
  events.push(holeCardEvent)
  pushFlopEvents(preFlopActions, 'PREFLOP')

  let isShowdown = false
  const dealerCards: any[] = []
  communityCards = communityCards?.filter((c: string) => c !== 'CB') ?? []
  // Flop
  if (communityCards?.length >= 3) {
    communityCards.forEach((c: string) => {
      dealerCards.push(formatCard(c))
    })

    tableCards.FLOP = dealerCards.slice(0, 3)
    pushFlopEvents(handHistory.roundDetails?.flop, 'FLOP', tableCards)

    // turn
    if (communityCards?.length >= 4) {
      tableCards.TURN = [dealerCards[3]]
      pushFlopEvents(handHistory.roundDetails?.turn, 'TURN', tableCards)

      // river
      if (communityCards?.length >= 5) {
        isShowdown = true
        tableCards.RIVER = [dealerCards[4]]
        pushFlopEvents(handHistory.roundDetails?.river, 'RIVER', tableCards)
      }
    }
  }

  roundStartIndex[isShowdown ? 'SHOWDOWN' : 'WINNER'] = events.length

  // seat info event
  events.push(constructSeatInfoEvent(playersInfo))
  events.push(constructPotInfoEvent({ totalPotAmount: potAmount, potAmountList: [potAmount], isRoundEnd: false, splashDetails }))
  events.push(constructDealerCardsEvent(tableCards, handHistory.hasRit && getRITCards(handHistory.communityCardsRIT, communityCards), 0))

  // hole card events
  events.push(constructShowHoleCardsEvent(handHistory.playerDetails))

  // winner info event
  events.push(constructWinnerInfoEvent(handHistory))

  // seat info event with chips after winning
  events.push(constructSeatInfoEvent(playersInfo, true))

  const roomProperty: RoomProperty = {
    gameNumberOfCards: numberOfHoleCards ?? 2,
    numberOfSeats: getNumberOfSeats(playersInfo),
    gameId: getGameId(numberOfHoleCards),
    isRit: handHistory.hasRit,
    bigBlind,
    smallBlind,
    ante,
  }

  const { userSeats, userSeatId } = getUserSeats(handHistory.playerDetails, username)
  console.log(JSON.stringify(events))
  return {
    events,
    handId,
    roundStartIndex,
    roomProperty,
    userSeats,
    userSeatId,
    currentUser: username,
    holeCardEvent,
  }
}

export const parseAPIHandHistory = (handData: any, detailList: any, summaryList: any) => {
  if (!handData || !detailList || !Array.isArray(summaryList)) {
    return null
  }

  const playerDetails: any[] = []
  summaryList.forEach((p: any) => {
    let winningAmount = parseFloat(p.winLoss)
    const holeCards = p.playerCards?.filter((c: string) => !['folded'].includes(c)) ?? []

    if (p.round === 2) {
      return
    }

    const handRank = [{ rank: p.winType, isWin: winningAmount > 0 }]

    if (handData.tableRit) {
      const ritPlayer = summaryList.find((a: any) => a.username === p.username && a.round === 2)

      if (ritPlayer) {
        const ritWinningAmount = parseFloat(ritPlayer.winLoss)
        handRank.push({ rank: ritPlayer.winType, isWin: ritWinningAmount > 0 })
        winningAmount += ritWinningAmount
      }
    }

    const obj = {
      username: p.username,
      winningAmount,
      userPosition: p.position,
      holeCards,
      isMuck: p.isMuckEnabled,
      cardFlip: holeCards.length > 0,
      handRank,
      startingChips: p.startingChips,
      seatId: p.seatId
    }
    playerDetails.push(obj)
  })

  const roundDetails = {}
  let totalPot = 0

  Object.keys(detailList).forEach((key: string) => {
    roundDetails[key] = detailList[key].usersAction.map((a: any) => {
      const amount = parseFloat(a.bet)
      totalPot += amount

      return {
        username: a.username,
        userAction: a.action,
        amount,
        userPosition: a.position,
      }
    })
  })

  const splashDetails = {
    isSplashDrop: false,
    splashDropAmount: 0,
    isMegaSplash: false,
  }

  if(handData.splashDropped) {
   splashDetails.isSplashDrop = handData.splashDropped
   splashDetails.splashDropAmount = handData.splashAmount
   splashDetails.isMegaSplash = handData.megaSplashDropped
  }

  return {
    handId: handData.handId,
    numberOfPlayers: summaryList.length ?? 0,
    hasRit: handData.tableRit,
    numberOfHoleCards: handData.playerCards?.length ?? NUMBER_OF_CARDS[GAME_ID[handData.miniGameTypeId]],
    totalPot,
    bigBlind: parseFloat(handData.bigBlind),
    smallBlind: parseFloat(handData.smallBlind),
    ante: handData.ante ?? 0,
    communityCards: handData.tableCards,
    communityCardsRIT: handData.tableRitCards,
    playerDetails,
    roundDetails,
    splashDetails
  }
}

// TODO : Remove if not used

// export const parseNGEHandHistory = (hand: any) => {
//   function getCardRank(rank: string) {
//     if (rank === '11') return 'J'
//     else if (rank === '12') return 'Q'
//     else if (rank === '13') return 'K'
//     else if (rank === '14') return 'A'
//     else {
//       return ''
//     }
//   }
//
//   function getFormattedCards(cards: any, numberOfCards = 5) {
//     if (!cards.length) {
//       return Array(numberOfCards).fill('CB')
//     }
//     const result: any[] = []
//
//     cards.forEach((card) => {
//       const cardNo = isNaN(card.slice(0, 2)) ? card.slice(0, 1) : card.slice(0, 2)
//       const cardName = card.slice(cardNo.length, cardNo.length + 1)
//       result.push(`${cardNo > 10 ? getCardRank(cardNo) : cardNo}${cardName}`)
//     })
//     return result
//   }
//
//   function getUserAction(roundDetail: any, playerPositionMap: any) {
//     const result: any[] = []
//     if (roundDetail) {
//       roundDetail.forEach((playerAction) => {
//         result.push({
//           username: playerAction.playerName,
//           userAction: playerAction.playerAction,
//           amount: playerAction.betAmount,
//           userPosition: playerPositionMap[playerAction.playerName],
//           time: playerAction.timeStamp,
//         })
//       })
//     }
//     return result
//   }
//
//   function getRoundDetails(roundDetails: any, playerDetailsData: any) {
//     const result: any = { preFlop: [], flop: [], turn: [], river: [] }
//
//     const playerPositionMap = playerDetailsData.reduce(
//       (previousValue, currentValue) => ({
//         ...previousValue,
//         [currentValue.playerName]: currentValue.playerPosition,
//       }),
//       {},
//     )
//
//     if (roundDetails) {
//       result.preFlop = getUserAction(roundDetails['PREFLOP'], playerPositionMap)
//       result.flop = getUserAction(roundDetails['FLOP'], playerPositionMap)
//       result.turn = getUserAction(roundDetails['TURN'], playerPositionMap)
//       result.river = getUserAction(roundDetails['RIVER'], playerPositionMap)
//     }
//
//     return result
//   }
//
//   function getHoleCards(cards: any, numberOfHoleCards: number) {
//     if (!cards) {
//       return []
//     }
//     return getFormattedCards(cards, numberOfHoleCards)
//   }
//
//   function getPlayerDetails(playerDetails: any, numberOfHoleCards: number) {
//     const result: any[] = []
//
//     if (playerDetails) {
//       playerDetails.forEach((player) => {
//         result.push({
//           username: String(player.playerName),
//           winningAmount: parseFloat(player.winAmount),
//           winType: String(player.winType),
//           cardFlip: Boolean(player.isCardFlip),
//           userPosition: String(player.playerPosition),
//           holeCards: getHoleCards(player.holeCards, numberOfHoleCards),
//           isFold: Boolean(player.isFold),
//           isMuck: Boolean(player.isMuck),
//           handRank: player.handRankList.map((item) => ({ rank: item.handRank, isWin: item.isWin })),
//           seatId: parseInt(player.seatId),
//           startingChips: parseFloat(player.startingChips),
//         })
//       })
//     }
//
//     return result
//   }
//
//   const communityCards = getFormattedCards(hand.communityCards)
//   const communityCardsRIT = Boolean(hand.hasRit) && hand.communityRITCards && getFormattedCards(hand.communityRITCards)
//
//   if (communityCardsRIT && communityCardsRIT.length < 5) {
//     communityCardsRIT.unshift(...communityCards.slice(0, 5 - communityCardsRIT.length))
//   }
//
//   const roundDetails = getRoundDetails(hand.playerActionDetailMap, hand.playerDetailsData)
//
//   let smallBlind = ''
//   let bigBlind = ''
//   roundDetails?.preFlop.forEach((user: any) => {
//     if (user.userAction === 'SB') smallBlind = user.amount
//     if (user.userAction === 'BB') bigBlind = user.amount
//   })
//
//   const handHistory = {
//     handId: parseInt(hand.handId),
//     numberOfPlayers: parseInt(hand.numberOfPlayers),
//     hasRit: Boolean(hand.hasRit),
//     numberOfHoleCards: parseInt(hand.numberOfHoleCards),
//     playerDetails: getPlayerDetails(hand.playerDetailsData, hand.numberOfHoleCards),
//     roundDetails,
//     totalPot: parseFloat(hand.totalPot),
//     communityCards,
//     communityCardsRIT,
//     bigBlind,
//     smallBlind,
//     splashDetails: hand.splashDetails
//   }
//   return handHistory
// }

export const parseAPIResponseHandHistory = (handDetails: any) => {
  const { details, summary } = handDetails.hand_detail || {}

  const summaryList = summary?.map((item: any) => {
    return {
      userId: item.user_id,
      username: item.username,
      position: item.position,
      winType: item.win_type,
      winLoss: item.win_loss,
      isMuckEnabled: item.is_muck_enabled,
      round: item.round,
      playerCards: modifyCardsValue(item.player_cards || []),
      startingChips: item.starting_chips,
      seatId: item.seat_id,
      evUsed: item?.ev_chop_details?.is_availed || false,
      evProfitLoss: item?.ev_chop_details?.profit_loss || 0,
      potAmount: item?.ev_chop_details?.equity_pot_details?.pot_amount || 0,
      equityPercentage: item?.ev_chop_details?.equity_pot_details?.equity_percentage || 0,
      evRoundName: item?.ev_chop_details?.round_name || null,
      amountWon: item?.ev_chop_details?.amount_won || null,
      fees: item?.ev_chop_details?.fees || null,
    }
  }) || []

  const { pre_flop: preFlop, flop, turn, river } = details
  const detailList = {}
  Object.entries({ preFlop, flop, turn, river }).forEach((item) => {
    const [key, value] = item
    const usersAction = value?.users_action?.map((item: any) => {
      return {
        action: item.action,
        bet: item.bet,
        position: item.position,
        username: item.username,
        userId: item.user_id,
      }
    }) || []
    detailList[key] = {
      tableCards: modifyCardsValue(value?.table_cards || []),
      usersAction,
    }
  })

  const handData = {
    handId: handDetails.hand_id,
    smallBlind: handDetails.small_blind,
    bigBlind: handDetails.big_blind,
    ante: handDetails.ante,
    blinds: `${handDetails.small_blind}/${handDetails.big_blind}`,
    evUsed: handDetails.ev_used,
    tableRit: handDetails.table_rit,
    playerCards: modifyCardsValue(handDetails.player_cards),
    tableCards: modifyCardsValue(handDetails.table_cards),
    tableRitCards: modifyCardsValue(handDetails.table_rit_cards),
    startDateTime: handDetails.start_datetime,
    winLoss: handDetails.win_loss,
    gameType: handDetails.game_type
  }

  return parseAPIHandHistory(handData, detailList, summaryList)
}
