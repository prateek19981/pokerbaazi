import { useCallback, useRef, useState, useEffect } from 'react'
import { AudioPlayer } from '@utils'
import { useStores } from '@models'
import { AppState } from 'react-native'

export const useGameEvents = (table, points, blocks) => {

  const timerRef = useRef(null)
  const store = useStores()
  const appState = useRef(AppState.currentState)
  const [appStateVisible, setAppStateVisible] = useState(appState.current)

  const play = useCallback((sound: string, timeout = 0) => {
    return setTimeout(() => {
      try {
        if (appState.current === "active")
          table.shouldPlaySounds && AudioPlayer.playSound(sound)
      } catch (err) {
        console.error('App is in background: ', err)
      }
    }, timeout)
  }, [table])

  const handleAppStateChange = (nextAppState) => {
    if (
      appState.current.match(/inactive|background/) &&
      nextAppState === "active"
    ) {
    }

    appState.current = nextAppState
    setAppStateVisible(appState.current)
  }

  useEffect(() => {
    AppState.addEventListener("change", handleAppStateChange)

    return () => {
      AppState.removeEventListener("change", handleAppStateChange)
    }
  }, [])

  const isSelectedBB = async () => {
    const data = await store.PokerModals.getPokerTableSettings.loadTableSettings()
    if (data) {
      return data.listSwitchItems[1].isSelected
    } else {
      return false
    }
  }

  const processTableEvent = useCallback((event, params) => {

    const time = Date.now() - params.timestamp

    // console.log('\x1b[36m%s\x1b[0m', `Event [${table.roomId}/${time}/${event}]: `, JSON.stringify(params))

    switch (event) {
      case 'flipCardAction': {

        blocks.dealCards.current && blocks.dealCards.current.openCards(0, params.cards)
        break

      }

      case 'seatInfo': {

        const seatInfoDataList = Object.values(params.seatInfoDataList)
        isSelectedBB().then((isSelected: boolean) => {
          blocks.playerBadge.current && blocks.playerBadge.current.init(time, seatInfoDataList, isSelected, table.bigBlind)
          blocks.playerImage.current && blocks.playerImage.current.init(time, seatInfoDataList, isSelected, table.bigBlind)
        })
        break

      }

      case 'showStaticBackCards': {
        blocks.dealCards.current && blocks.dealCards.current.dealCards(time, Array.from(params.seatIndices), params.numberOfCards)
        break

      }

      case 'openCards': {

        blocks.dealCards.current && blocks.dealCards.current.openCards(0, params.cards)
        break

      }

      case 'leaveSeat': {

        if (params.seatId === table.currentTurnSeatId) {
          clearTimeout(timerRef.current)
          blocks.timing.current && blocks.timing.current.hide()
        }
        blocks.dealCards.current && blocks.dealCards.current.removeCards(0, params.seatId)
        blocks.playerImage.current && blocks.playerImage.current.hide(time, params.seatId)
        blocks.playerBadge.current && blocks.playerBadge.current.hide(time, params.seatId)

        if (params.seatId === table.currentTurnSeatId) {
          clearTimeout(timerRef.current)
          blocks.timing.current && blocks.timing.current.hide()
        }
        break

      }

      case 'dealCards': {

        const userCards = []
        if (params.currentUserSeatId && params.userCards && params.userCards.length > 0) {
          userCards.push({
            userCards: Array.from(params.userCards),
            seatId: params.currentUserSeatId
          })
        }
        const arraySeatIndices = Array.from(params.seatIndices)

        blocks.dealCards.current && blocks.dealCards.current.dealCards(
          time,
          arraySeatIndices,
          params.numberOfCards,
          userCards
        )
        play('cardsDeal')
        break

      }

      case 'gameInitData': {

        blocks.dealer.current && blocks.dealer.current.show(time, params.dealerSeatId)
        break

      }

      case 'userJoinGame': {
        blocks.playerImage.current && blocks.playerImage.current.show(time, params)
        blocks.playerBadge.current && blocks.playerBadge.current.show(time, params)
        break

      }

      case 'playerStateChange': {

        const getCaption = status => {
          if (status === 1) return 'WaitForBB'
          else if (status === 2) return 'Disconnected'
          else if (status === 3) return 'sitOut'
          else if (status === 4) return 'Reserved'
          return 'none'
        }

        const status = getCaption(params.status)
        blocks.playerImage.current && blocks.playerImage.current.status(time, params.seatId, status)
        blocks.playerBadge.current && blocks.playerBadge.current.status(time, params.seatId, status)
        break

      }

      case 'lastUserTurnDetails': {

        switch (params.lastUserTurnAction) {
          case 'call': {
            play('call')
            break
          }
          case 'fold': {
            play('fold')
            break
          }
          case 'raise': {
            play('raise')
            break
          }
          case 'check': {
            play('check')
            break
          }
          case 'allin': { break }
        }

        blocks.playerBadge.current && blocks.playerBadge.current.status(time, params.seatId, params.lastUserTurnAction)
        if (params.lastUserTurnAction === 'fold') {
          blocks.playerImage.current && blocks.playerImage.current.status(time, params.seatId, 'fold')
          blocks.dealCards.current && blocks.dealCards.current.removeCards(0, params.seatId)
        }
        break

      }

      case 'showSpinner': {

        if (!params.time) break

        timerRef.current = play('timeEnding', (Number(params.time) - 3) * 1000)

        // timerRef.current = setTimeout(() => {
        //   play('timeEnding')
        // }, (Number(params.time) - 3) * 1000)

        if (params.timerName === 'ExtraTime') {
          blocks.playerBadge.current && blocks.playerBadge.current.status(time, params.seatId, 'extraTime')
        }
        if (params.timerName === 'DisconnectedTime') {
          blocks.playerBadge.current && blocks.playerBadge.current.status(time, params.seatId, 'disconnected')
        }
        blocks.timing.current && blocks.timing.current.show(time, Number(params.seatId), Number(params.time))

        break

      }

      case 'stopSpinner': {

        clearTimeout(timerRef.current)
        blocks.timing.current && blocks.timing.current.hide()
        break

      }

      case 'tableChips': {

        const { eventType, timestamp, ...rest } = params
        blocks.moveChips.current && blocks.moveChips.current.betChips(0, Object.values(rest))
        break

      }

      case 'betChips': {

        const { eventType, timestamp, ...rest } = params
        isSelectedBB().then((isSelected: boolean) => {
          blocks.playerBadge.current && blocks.playerBadge.current.balance([params], isSelected, table.bigBlind)
          blocks.moveChips.current && blocks.moveChips.current.betChips(0, [
            {
              seatId: rest.seatId,
              amount: rest.betAmount,
            },
          ])
          play('betChips')
        })
        break
      }

      case 'collectTableChips': {

        blocks.moveChips.current.collectChips(0)
        play('collectionChips')
        break

      }

      case 'resetGameTable': {

        blocks.dealCards.current && blocks.dealCards.current.resetCards(time)
        blocks.moveChips.current && blocks.moveChips.current.reset()
        blocks.openCards.current && blocks.openCards.current.reset(0)

        blocks.playerImage.current && blocks.playerImage.current.clean(time)
        blocks.playerBadge.current && blocks.playerBadge.current.clean(time)
        break

      }

      case 'potInfo': {

        if (params.potAmountList) {
          blocks.moveChips.current && blocks.moveChips.current.updatePotsAmounts(params.isInitial ? time : 0, params.potAmountList)
        }
        break

      }

      case 'totalPotInfo': {
        if (params.totalPotAmount) {
          blocks.moveChips.current && blocks.moveChips.current.updateTotalPotAmount(params.totalPotAmount)
        }
        break
      }

      case 'winnerInfo': {

        isSelectedBB().then((isSelected: boolean) => {
          blocks.winner.current && blocks.winner.current.show(time, params.winnerInfo)
          blocks.playerBadge.current && blocks.playerBadge.current.balance(params.winnerInfo, isSelected, table.bigBlind)
          blocks.moveChips.current && blocks.moveChips.current.winChips(0, params.winnerInfo)
          blocks.dealCards.current && blocks.dealCards.current.highlightCards(0, params.winnerInfo)
          // isFocused && play&& AudioPlayer.playSound('
          play('win')

          if (params.winnerInfo) {
            const bestHandCards = []
            params.winnerInfo.forEach(el => {
              if (el.bestHandCards) {
                el.bestHandCards.forEach(card => {
                  if (!bestHandCards.includes(card)) {
                    bestHandCards.push(card)
                  }
                })
              }
            })

            blocks.openCards.current && blocks.openCards.current.highlight(0, bestHandCards)
          }
        })
        break
      }

      case 'staticTableCards': {
        blocks.openCards.current && blocks.openCards.current.open(null, params.cards)
        break
      }

      case 'revealCards': {
        if (blocks.openCards.current) {
          const numberOfCards = params.cards.length

          if (numberOfCards === 5) play('river')
          else if (numberOfCards === 4) play('turn')
          else if (numberOfCards >= 0) play('flop')

          blocks.openCards.current.open(time, params.cards)
        }
        // blocks.openCards.current && blocks.openCards.current.open(0, params.cards)
        break
      }

      case 'topUpDetails': {
        isSelectedBB().then((isSelected: boolean) => {
          blocks.playerBadge.current && blocks.playerBadge.current.balance(params.balance, isSelected, table.bigBlind)
        })
        break
      }

      case 'showChatMessage': {
        if (params.seatId !== -1) blocks.chatBubble.current && blocks.chatBubble.current.show(params.seatId, params.message)
        break
      }
      case 'showSmiley': {
        blocks.emoji.current && blocks.emoji.current.show(params.smileySeatId, params.smileyId)
        break
      }

      default:
        break
    }
  },
  [table.isTableReady],
  )

  return { processTableEvent }
}
