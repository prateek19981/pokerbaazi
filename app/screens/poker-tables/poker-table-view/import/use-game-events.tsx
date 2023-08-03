import { Logger } from '@baazi-games/rn-services-logger'
import { useCallback, useEffect, useRef } from 'react'

import { AppHaptics, AudioPlayer, convertNumberToCommasKLC, images, getGameListType, PLOTLINE_EVENTS, SoundType, trackPlotlineEvent } from '@utils'
import { GAME_ID, GameVariants, SNACKBAR_STATUS, ToasterPriority } from '@constants'
import { useStores } from '@models'
import { config } from '@config'
import { Sentry } from '@services'
import { translate } from '@translate'

import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'
import { PlayerPoints, SeatShiftAnimationType } from './use-game-points'

import { autorun } from 'mobx'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { tableBackgrounds, tableDesks } from '../assets'

export const normalizeCard = (card = '') => card && card.includes('10') ? card.replace('10', 'T') : card

let gcLastRunTime = Date.now()
let gcISRun = false

const garbageCollection = () => {
  const timePassed = Date.now() - gcLastRunTime
  if (timePassed <= 1000 || gcISRun) return
  gcISRun = true
  global.gc()
  gcLastRunTime = Date.now()
  gcISRun = false
}

export const useGameEvents = (table: PokerTableView | PokerTableViewNew, points: PlayerPoints, blocks, modals, sharedComponents: SharedComponentsRef) => {

  const store = useStores()
  const potsRef = useRef([])
  const potsRitRef = useRef([])
  const chipsRef = useRef([])
  const currentUserSeatedRef = useRef<boolean>(false)

  const play = useCallback(async (sound: SoundType, force = false) => {
    try {
      if (table.isAudible && !store.isAppMinimized && config.ENABLE_AUDIO) {
        await AudioPlayer.playSound(sound, force)
      }
    } catch (err) {
      Sentry.log(`Cannot play sound: ${JSON.stringify({ err })}`)
    }
  }, [table])

  const vibrate = useCallback(() => {
    try {
      if (table.canVibrate && !store.isAppMinimized) {
        AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Heavy)
      }
    } catch (err) {
      Sentry.log(`Cannot vibrate: ${JSON.stringify({ err })}`)
    }
  }, [table])

  const shiftSeats = async (animate = true, seatId: number) => {

    if (seatId === null || seatId === undefined || seatId < 0) {
      return
    }

    try {

      if (animate) table.setShiftSeats(1)

      await points.shiftSeats(seatId, animate ? SeatShiftAnimationType.Orbiting : null)

      await Promise.all([
        blocks.dealCards?.current.hidePercentage(animate),
        ...blocks.emoji?.current?.getAll()?.map(emoji => emoji.hide(animate)) as any [],
        ...blocks.chatBubble?.current?.getAll()?.map(bubble => bubble.hide(animate)) as any []
      ])

      if (animate) table.setShiftSeats(2)

    } catch (err) {
      console.log(`Shift Seats: ${JSON.stringify({ err })}`)
      Sentry.log(`Shift Seats: ${JSON.stringify({ err })}`)
    }

  }

  const updateBorder = async (animate = true, seatId: number, notes = [], username = '', userId?: number) => {
    const colorRegex = /^#([0-9A-F]{3}){1,2}$/i

    const gameState = table?.c?.gameState

    if (gameState?.gameAnonymous) {
      return
    }

    const player = blocks.player?.current?.getByIndex(seatId)
    if (!player) return
    const note = table?.newGameEngine ? notes.find(user => user.userName === username) : notes.find(user => user.userId === userId)

    if (note) {

      if (note.color && colorRegex.test(note.color)) {
        player.updateBorder(note.color)
      } else if (note?.color === '') {
        player.updateBorder()
      }

      if (note.message) {
        await player.getStatus().setNoteVisibility(animate, true)
      } else {
        await player.getStatus().setNoteVisibility(animate, false)
      }
    } else {
      player.updateBorder()
    }
  }

  const statusUpdate = async (animate = true, seatId, status = '', isSitOut = false) => {
    try {
      const player = blocks.player?.current?.getByIndex(seatId)

      const indicatorStatus = blocks.status?.current?.getByIndex(seatId)

      if (!player) return

      const playerSeat = player.getSeat()
      const playerStatus = player.getStatus()

      const { playerTurnValue } = playerStatus.getVariables()

      if (playerTurnValue.current === 'fold' && (status === 'rejoin' || status === 'inuse')) return

      if ((playerTurnValue.current === 'sitOut' || !isSitOut) && status === 'rejoin') {
        status = 'none'
      }

      if (['none', 'empty', 'reserved'].includes(status)) {
        // if ((currentUserSeatedRef.current && status === 'none') || gameState?.isTourney || gameState?.isZoomGame) {
        //   playerSeat.setType(animate, 'empty')
        // }
        playerSeat.setType(animate, status)

        await playerSeat.setVisibility(animate, true)
      }

      if (['fold', 'waitingForBlinds', 'sitOut'].includes(status) || isSitOut) {
        player.getVisibility() && await playerStatus.showBlackout(animate, true)
      } else {
        await playerStatus.showBlackout(animate, false)
      }

      if (playerTurnValue.current === status && status !== 'none') return

      if (status === 'allin' && indicatorStatus) {
        indicatorStatus.show(animate)
      }

      if (['call', 'fold', 'raise', 'allin', 'check', 'straddle', 'sb', 'bb', 'muck', 'waitingForBlinds', 'waitingForRebuy'].includes(status)) {
        await playerStatus.showPlayerTurn(animate, status)
      } else if (['extraTime', 'disconnectedTime'].includes(status)) {
        await playerStatus.showPlayerTurn(animate, status)
      }
      if (status === 'none' && playerTurnValue.current === 'waitingForBlinds') {
        await playerStatus.showPlayerTurn(animate, false)
      }

      if (['call', 'fold', 'raise', 'allin', 'check', 'straddle', 'sb', 'bb', 'muck', 'waitingForBlinds', 'waitingForRebuy', 'none'].includes(status)) {
        await playerStatus.showSitout(animate, false)
      }
      if ((['sitOut'].includes(status) || isSitOut) && player.getVisibility()) {
        await playerStatus.showSitout(animate, true)
      }
    } catch (error) {
      console.log('Error Status Update', error)
    }
  }

  const statusClean = async (animate, roundResp = false, flipResp = false) => {
    const player = blocks.player?.current?.getAll()
    if (!player || !player.length) return Promise.resolve()
    const promises = player?.map(async (player) => {
      const playerStatus = player.getStatus()
      const { playerTurnValue } = playerStatus.getVariables()

      if (flipResp && ['fold', 'muck'].includes(playerTurnValue.current)) {
        return null
      }

      if (roundResp && ['fold', 'allin'].includes(playerTurnValue.current)) {
        return null
      }

      if (playerTurnValue.current !== 'waitingForBlinds') {
        await playerStatus.showPlayerTurn(animate, null)
      }
    })

    return Promise.all(promises)
  }

  const setPlayerSeatEmpty = (showEmpty: boolean) => {
    blocks.player?.current?.getAll()?.forEach((player) => {
      player.getSeat().setType(false, showEmpty ? 'empty' : 'none')
    })
  }

  const tableInit = async (params, onCatch) => {

    const gameState = table?.c?.gameState

    const theme = store.PokerTables.pokerTableSettings.currentTheme

    // Formatting users balances
    const seats = params.userSeats.map(user => {
      const stake = store.PokerTables.getFormattedBalance(user.stake, gameState?.gameBigBlind, gameState?.isTourney)
      return { ...user, stake }
    })

    setPlayerSeatEmpty(params.userSeated || gameState?.isTourney || gameState?.isZoomGame)

    // Setting player rotation accordingly to the current position of user in 'dealer chat' for zoom
    if (params.isDummyTable) {

      const user = seats.find(seat => seat.seatId === params.userSeatId)

      const player = blocks.player?.current?.getByIndex(0)

      player.setUsername(user.username)
      player.setBalance(user.stake)
      player.setAvatar(user.avatarId)

      player.setVisibility(false, true)

      return
    }

    if (params.isZoomGame) {
      // Case - disconnection when user is in sitOut
      // hiding Table Closed message for Flash if getting table-init for that table
      modals.tourneyMessage?.current?.hide()
    }

    if (params.isAllInFold && params.userSeated && store.AppStateStore.showAofInfoStackPopUp) {
      store.AppStateStore.updateAoFStackInfoPopUpCount()
      modals.tableInfo.current.show({
        header: translate('pokerTable.aofHeader'),
        message: [
          {
            image: images['image_aof_rule_1'],
            text: translate('pokerTable.aofRule1')
          },
          {
            image: images['image_aof_rule_2'],
            text: translate('pokerTable.aofRule2')
          },
          {
            image: images['image_aof_rule_3'],
            text: translate('pokerTable.aofRule3')
          },
          {
            image: images['image_aof_rule_4'],
            text: translate('pokerTable.aofRule3')
          }
        ],
        imageRatio: 3,
        imageWidth: 48,
        imageHeight: 48,
        headerBackground: images['image_aof_header_bg'],
        leftAlign: true,
        buttons: [
          { label: 'Okay', handler: () => modals.tableInfo.current?.hide() },
        ],
      })
    }

    const currentUserData = seats.find(user => user.seatId === params.userSeatId)
    currentUserSeatedRef.current = params.userSeated

    potsRef.current = [...params.gamePots]
    potsRitRef.current = [...params.gamePotsRit]
    chipsRef.current = [...params.gameChips]

    // Formatting pots amount
    const pots = [...params.gamePots]
    const potsRit = [...params.gamePotsRit]

    // Formatting chips amount
    const userChips = params.gameChips.map(user => {
      const amount = store.PokerTables.getFormattedBalance(user.amount, gameState?.gameBigBlind, gameState?.isTourney)
      return { ...user, amount }
    })

    // Formatting total pot amount
    const totalPotAmount = store.PokerTables.getFormattedBalance(params.gameTotalPotAmount, gameState?.gameBigBlind, gameState?.isTourney)
    const hideTotalPot = params.gameTotalPotAmount === 0

    if (params.isZoomGame && params.userSeated) await blocks.player?.current?.showPlaceholder(currentUserData)

    shiftSeats(false, params.userSeatId)

    if (gameState?.isTourney) {
      modals.bounty?.current?.setTournamentName(params.gameName)
      Promise.all(blocks.player?.current?.getAll()?.map((player) => player.getBountyChip().hide()) || []).catch(onCatch)
    }

    Promise.all(blocks.player?.current?.getAll()?.map((player, seatId) => {
      const user = seats.find(seat => seat.seatId === seatId)
      if (user) {
        if (player) {
          player.setUsername(user.username)
          player.setBalance(user.stake)
          player.setAvatar(user.avatarId)
          return Promise.all([
            updateBorder(false, user.seatId, gameState?.userNotes, user.username, user.userId),
            player.getSeat().setVisibility(false, true),
            player.setVisibility(false, true),
            statusUpdate(false, user.seatId, user.state, user.isSitOut),
          ])
        }
        else {
          table.setPlayersVisibility(false)
          Sentry.log(`USE_GAME_EVENTS_TABLE_INIT - Player not found at ${seatId}`)
          return Promise.resolve()
        }
      } else {
        return Promise.all([
          player.getSeat().setVisibility(false, true),
          player.setVisibility(false, false),
        ])
      }

    }))?.catch(onCatch)

    if (params.isZoomGame && seats.length > 1) {

      table.c.setSeatAnimShown(true)

    }

    table.c.previousUserSeatId = params.userSeatId

    const openCards = params.openCards.map(normalizeCard)
    const userSeats = seats
      .filter((seat: any) => seat.cards.length > 0 && (params.userSeatId === seat.seatId || seat.state !== 'fold'))
      .map((seat: any) => ({ seatId: seat.seatId, cards: seat.cards.map(normalizeCard) }))

    ;(async () => {
      try {
        await blocks.dealCards?.current?.dealCards(false, userSeats, params.userSeatId, theme.backCardType)
        await blocks.dealCards?.current?.openCards(false, userSeats, params.userSeatId, theme.frontCardType)
        store.AppStaticConfigStore?.highlightCardsConfig?.enabledGameIds?.includes(table.gameId) && await blocks.dealCards?.current?.highlightCards(gameState?.userBestHand)
      } catch (err) {
        onCatch(err)
      }
    })()

    const isCurrentUserFolded = seats.find(user => params.userSeatId === user.seatId && user.state === 'fold')
    if (isCurrentUserFolded) {
      blocks.dealCards?.current?.dimCards(false, params.userSeatId).catch(onCatch)
    }

    sharedComponents.tabs?.current?.updateTotalPotAmount(table.tableIndex, totalPotAmount, hideTotalPot || !gameState?.userSeated)

    Promise.all([
      // blocks.dealCards?.current?.openCards(false, userSeats, params.userSeatId),
      blocks.openCards?.current?.open(false, openCards, theme.frontCardType, theme.backCardType),
      blocks.bankChips?.current?.updateTotalPotAmount(false, totalPotAmount, hideTotalPot),
      blocks.bankChips?.current?.updatePotsAmounts(false, {
        pots,
        potsRit
      }, (value) => store.PokerTables.getFormattedBalance(value, gameState?.gameBigBlind, gameState?.isTourney)),
      blocks.userChips?.current?.betChips(false, userChips),
    ])?.catch(onCatch)

    if (params.dealSeatId > -1) {
      blocks.dealer?.current?.getByIndex()?.show(false, params.dealSeatId)
    }

    blocks.details?.current?.setData(params)?.catch(onCatch)

    table.getPlayerStats(gameState?.isTourney, params.userSeats.map(user => user.userId))
  }

  useEffect(() => {
    const disposer1 = autorun(() => {
      (async (_) => {
        try {
          const gameState = table?.c?.gameState

          const currentTheme = store.PokerTables.pokerTableSettings.currentTheme
          const isFinalGame = gameState?.isFinalGame
          const tableThemeId = gameState?.tableThemeId

          if (currentTheme) {

            const { frontCardType, backCardType } = currentTheme

            let { backgroundType } = currentTheme
            let deskType = backgroundType

            if (table.isZoom) {
              backgroundType = 'tourneyBackgroundZoom'
              deskType = 'tourneyDeskZoom'
            } else if (table.isTableAllInFold) {
              backgroundType = 'tourneyBackgroundAof'
              deskType = 'tourneyDeskAof'
            } else if (table.isTutorial) {
              backgroundType = 'tutorialBackground1'
              deskType = 'tutorialDesk1'
            } else if (table.gameId === 21) {
              backgroundType = 'tourneyBackgroundSuperHoldem'
              deskType = 'tourneyDeskSuperHoldem'
            }

            if (!isFinalGame && !tableThemeId) {
              // Updating Desk image
              sharedComponents.desk.current[table.roomId] && sharedComponents.desk.current[table.roomId]?.setNativeProps({ source: tableDesks[deskType] })

              // Updating Background image
              sharedComponents.background.current[table.roomId] && sharedComponents.background.current[table.roomId]?.setNativeProps({ source: tableBackgrounds[backgroundType] })
            }

            // Updating table and deal cards front and back
            blocks.openCards?.current?.updateCards(frontCardType, backCardType)
            blocks.dealCards?.current?.updateCards(frontCardType, backCardType)
          }
        } catch (err) {
          console.log('updateCards ', err)
        }
      })(`${store.PokerTables.pokerTableSettings.currentTheme}`)
    })

    const disposer2 = autorun(() => {
      (async (_) => {
        if (!table.isTableExiting && table.isAlive) {
          try {
            const gameState = table?.c?.gameState
            const usersBalance = gameState?.userSeats?.map(user => {
              const balance = store.PokerTables.getFormattedBalance(user.stake, gameState?.gameBigBlind, gameState?.isTourney)
              return { seatId: user.seatId, balance }
            })

            if (blocks.bankChips?.current && blocks.userChips?.current) {

              const userChips = chipsRef?.current?.map(user => {
                const amount = store.PokerTables.getFormattedBalance(user.amount, gameState?.gameBigBlind, gameState?.isTourney)
                return { ...user, amount }
              })

              const potsInfo = {
                pots: [...potsRef.current],
                potsRit: [...potsRitRef.current],
              }

              const totalPotAmount = store.PokerTables.getFormattedBalance(gameState?.gameTotalPotAmount, gameState?.gameBigBlind, gameState?.isTourney)
              const hideTotalPot = gameState?.gameTotalPotAmount === 0
              sharedComponents.tabs?.current?.updateTotalPotAmount(table.tableIndex, totalPotAmount, hideTotalPot || !gameState?.userSeated)

              await Promise.all([
                blocks.bankChips?.current?.updateTotalPotAmount(true, totalPotAmount, hideTotalPot),
                !gameState?.isHandFinished && blocks.bankChips?.current?.updatePotsAmounts(true, potsInfo, (value) => store.PokerTables.getFormattedBalance(value, gameState?.gameBigBlind, gameState?.isTourney)),
                blocks.userChips?.current?.betChips(true, userChips),
              ])
            }

            if (modals.raiseAction?.current && !modals.raiseAction?.current?.isRaiseActionVisible() && !table.isTableAllInFold) {
              modals.playerAction?.current?.updateCallAmountText()
              modals.raiseAction?.current?.updateStack()
            }

            //  blocks.player?.current?.balance(usersBalance)
            usersBalance?.forEach(
              ({ seatId, balance }) => blocks.player?.current?.getByIndex(seatId)?.setBalance(balance),
            )
          } catch (err) {
            console.log('betChips ', err)
          }
        }
      })(`${store.PokerTables.isBBTourneySelected} ${store.PokerTables.isBBCashGameSelected} ${table?.c?.gameState?.gameBigBlind}`)
    })

    const disposer3 = autorun(() => {
      (async (_) => {
        const gameState = table?.c?.gameState
        if (gameState) {
          const currentUser = gameState?.userSeats.find(user => user.seatId === gameState?.userSeatId)
          if (currentUser?.cards && currentUser?.cards?.length > 0) {
            sharedComponents.tabs?.current?.showTabCards(table.tableIndex, currentUser.cards, 0)
          } else {
            sharedComponents.tabs?.current?.hideTabCards(table.tableIndex, 0)
          }
          if ((gameState?.turnSeatId || gameState?.turnSeatId === 0) && (gameState?.turnSeatId === gameState?.userSeatId)) {
            sharedComponents.tabs?.current?.toggleTabTimer(table.tableIndex, true, 0)
          } else {
            sharedComponents.tabs?.current?.toggleTabTimer(table.tableIndex, false, 0)
          }
        }
      })(`${table.tableIndex}`)
    })

    return () => {
      disposer1()
      disposer2()
      disposer3()
    }

  }, [])

  let flipCardResp = []

  const handleMain = useCallback(async (event: string, params: any) => {
    const roomId = table.roomId

    if (!table.isAlive) return

    const onCatch = (err) => Logger.log(`Error in use game events roomId: ${roomId} Event -${event} Params - ${params}  Error - ${JSON.stringify(err)}`)

    try {
      const gameState = table?.c?.gameState

      const theme = store.PokerTables.pokerTableSettings.currentTheme

      const shouldAnimate = table.isActive

      let syncTable = false
      const prvHandId = gameState?.gameHandId

      // const time = params.timestamp ? Date.now() - params.timestamp : null
      // QUEUED EVENTS FROM THE MODEL:

      // Below check is to always sync the game state on basis of handIds from BE, probably remove this once all related bugs gets fixed.
      if (params?.gameHandId) {
        if (gameState?.gameHandId) {
          if (gameState?.gameHandId !== params.gameHandId) {
            if (gameState?.lastGameResetHandId !== gameState?.gameHandId) { // Checking if last table-reset is called or not
              Logger.log(`===== REINITIALIZING, syncTable = true: ${event} previous hand - ${gameState?.gameHandId}, new hand - ${params.gameHandId}`)
              syncTable = true
            }
            gameState?.setState({ gameHandId: params.gameHandId })
          }
        } else {
          gameState?.setState({ gameHandId: params.gameHandId })
        }
      }

      Logger.log(`Frontend - Event - ${event} shouldAnimate - ${shouldAnimate} roomId - ${table.roomId} params - ${JSON.stringify(params)} `)

      // event to show first time handreplayer introducing animation
      if (event === 'table-user-hand-played') {
        const { handReplayerConfig } = store.AppStaticConfigStore
        const handReplayerEnabled =
          (table.newGameEngine && handReplayerConfig?.enabledForNGE) || (!table.newGameEngine && handReplayerConfig?.enabledForOGE)

        if (handReplayerEnabled && !store.AppStateStore.firstHandPlayed) {
          store.AppStateStore.setFirstHandPlayed()
        }
        return
      }

      if (event === 'table-init') {
        tableInit(params, onCatch)

        // // Setting player rotation accordingly to the current position of user in 'dealer chat' for zoom
        // if (params.isZoomGame && params.isDummyTable) {
        //   // if (shiftSeatId > 0 && shiftSeatId !== gameState?.userSeatId)
        //   shiftSeats(false, params.userSeatId)
        //
        //   // Formatting users balances
        //   const seats = params.userSeats.map(user => {
        //     const stake = store.PokerTables.getFormattedBalance(user.stake, gameState?.gameBigBlind, gameState?.isTourney)
        //     return { ...user, stake }
        //   })
        //   // blocks.commonValues?.current?.setZoomGame(params.isZoomGame)
        //   // blocks.player?.current?.init(null, seats, gameState?.userNotes, true)
        //
        //   if (
        //     currentUserSeatedRef.current ||
        //     gameState?.isTourney ||
        //     gameState?.isZoomGame
        //   ) {
        //     setPlayerSeatEmpty(true)
        //   } else {
        //     setPlayerSeatEmpty(false)
        //   }
        //
        //   Promise.all([
        //     ...points.seats.map(async (_, seatId) => {
        //       if (!seats.find(user => user.seatId === seatId)) {
        //         const player = blocks.player?.current?.getByIndex(seatId)
        //         if (!player) return
        //         await player.setVisibility(false, false)
        //         await player.getSeat().setVisibility(false, true)
        //       }
        //     }),
        //     ...seats.map(user => {
        //       const player = blocks.player?.current?.getByIndex(user.seatId)
        //       if (!player) return Promise.resolve()
        //       player.setUsername(user.username)
        //       player.setBalance(user.stake)
        //       player.setAvatar(user.avatarId)
        //       return Promise.all([
        //         player.getSeat().setVisibility(false, true),
        //         player.setVisibility(false, true),
        //         statusUpdate(false, user.seatId, user.state, user.isSitOut),
        //       ])
        //     })
        //   ])?.catch(onCatch)
        //
        //   return
        // }
        //
        // // Set player seat rotation.
        // // if (shiftSeatId > 0 && shiftSeatId !== gameState?.userSeatId)
        // shiftSeats(false, params.userSeatId)
        //
        // // Formatting users balances
        // const seats = params.userSeats.map(user => {
        //   const stake = store.PokerTables.getFormattedBalance(user.stake, gameState?.gameBigBlind, gameState?.isTourney)
        //   return { ...user, stake }
        // })
        //
        // // Formatting pots amount
        // const pots = [...params.gamePots]
        // const potsRit = [...params.gamePotsRit]
        //
        // // Formatting chips amount
        // const userChips = params.gameChips.map(user => {
        //   const amount = store.PokerTables.getFormattedBalance(user.amount, gameState?.gameBigBlind, gameState?.isTourney)
        //   return { ...user, amount }
        // })
        //
        // // Formatting total pot amount
        // const totalPotAmount = store.PokerTables.getFormattedBalance(params.gameTotalPotAmount, gameState?.gameBigBlind, gameState?.isTourney)
        // const hideTotalPot = params.gameTotalPotAmount === 0
        //
        // // Setting seats with no player to cross or empty icon
        // // if (blocks.commonValues?.current) {
        // //   blocks.commonValues?.current?.setCurrentUserSeated(params.userSeated)
        // //   blocks.commonValues?.current?.setTourney(gameState?.isTourney)
        // //   blocks.commonValues?.current?.setZoomGame(gameState?.isZoomGame)
        // //   blocks.commonValues?.current?.setAnonymousTable(gameState?.gameAnonymous)
        // //   blocks.commonValues?.current?.setPLO6(gameState?.gameNumberOfCards === 6)
        // // }
        //
        // currentUserSeatedRef.current = params.userSeated
        //
        // if (gameState?.isTourney) {
        //   modals.bounty?.current?.setTournamentName(params.gameName)
        //   Promise.all([
        //     // ...blocks.bountyChips?.current?.getAll().map((chip) => chip.hide()) as any,
        //     ...blocks.player?.current?.getAll()?.map((player) => player.getBountyChip().hide()) as any
        //   ])?.catch(onCatch)
        // }
        //
        // potsRef.current = [...params.gamePots]
        // potsRitRef.current = [...params.gamePotsRit]
        // chipsRef.current = [...params.gameChips]
        //
        // if (params.isZoomGame && seats.length > 1) {
        //   const currentUserData = seats.find(user => user.seatId === params.userSeatId)
        //
        //   if (table.c?.previousUserSeatId !== null) {
        //
        //     // Already shifting table position above
        //     // blocks.player?.current?.hide(null, table.c?.previousUserSeatId)
        //     // blocks.player?.current?.show(null, currentUserData, gameState?.userNotes)
        //
        //     if (
        //       currentUserSeatedRef.current ||
        //       gameState?.isTourney ||
        //       gameState?.isZoomGame
        //     ) {
        //       setPlayerSeatEmpty(true)
        //     } else {
        //       setPlayerSeatEmpty(false)
        //     }
        //
        //     const previousPlayer = blocks.player?.current?.getByIndex(table.c?.previousUserSeatId)
        //     if (previousPlayer) {
        //       Promise.all([
        //         previousPlayer.setVisibility(false, false),
        //         previousPlayer.getSeat().setVisibility(false, true),
        //       ])?.catch(onCatch)
        //     }
        //
        //     const player = blocks.player?.current?.getByIndex(currentUserData?.seatId)
        //     if (player) {
        //       player.setUsername(currentUserData.username)
        //       player.setBalance(currentUserData.stake)
        //       player.setAvatar(currentUserData.avatarId)
        //       Promise.all([
        //         updateBorder(false, currentUserData.seatId, gameState?.userNotes, currentUserData.username, currentUserData.userId),
        //         player.getSeat().setVisibility(false, false),
        //         player.setVisibility(false, true),
        //         statusUpdate(false, currentUserData.seatId, currentUserData.state, currentUserData.isSitOut),
        //       ])?.catch(onCatch)
        //     }
        //   }
        //   const _seats = seats.filter(user => user.seatId !== params.userSeatId)
        //
        //   // blocks.player?.current?.showMultiple(time, _seats, gameState?.userNotes, true)
        //   if (
        //     gameState?.isZoomGame
        //   ) {
        //     setPlayerSeatEmpty(true)
        //   }
        //
        //   Promise.all(_seats.map(user => {
        //     const player = blocks.player?.current?.getByIndex(user.seatId)
        //     if (!player) return Promise.resolve()
        //     player.setUsername(user.username)
        //     player.setBalance(user.stake)
        //     player.setAvatar(user.avatarId)
        //     return Promise.all([
        //       updateBorder(false, user.seatId, gameState?.userNotes, user.username, user.userId),
        //       player.getSeat().setVisibility(false, true),
        //       player.setVisibility(false, true),
        //       statusUpdate(false, user.seatId, user.state, user.isSitOut),
        //     ])
        //   }))?.catch(onCatch)
        //
        //   if (table.c?.previousUserSeatId !== params.userSeatId) {
        //     table.c.previousUserSeatId = params.userSeatId
        //   }
        //
        //   (table.c as RoomHandler).setSeatAnimShown(true)
        //
        // } else {
        //   if (table.c?.previousUserSeatId !== params.userSeatId) {
        //     table.c.previousUserSeatId = params.userSeatId
        //   }
        //
        //   // blocks.player?.current?.init(null, seats, gameState?.userNotes, true)
        //   if (
        //     currentUserSeatedRef.current ||
        //     gameState?.isTourney ||
        //     gameState?.isZoomGame
        //   ) {
        //     setPlayerSeatEmpty(true)
        //   } else {
        //     setPlayerSeatEmpty(false)
        //   }
        //
        //   Promise.all(
        //     points.seats.map(async (_, seatId) => {
        //       if (!seats.find(user => user.seatId === seatId)) {
        //         const player = blocks.player?.current?.getByIndex(seatId)
        //         if (!player) return
        //         await Promise.all([
        //           player.setVisibility(false, false),
        //           player.getSeat().setVisibility(false, true),
        //         ])
        //       }
        //     })
        //   )?.catch(onCatch)
        //
        //   Promise.all(
        //     seats.map(user => {
        //       const player = blocks.player?.current?.getByIndex(user.seatId)
        //       if (!player) return Promise.resolve()
        //       player.setUsername(user.username)
        //       player.setBalance(user.stake)
        //       player.setAvatar(user.avatarId)
        //       return Promise.all([
        //         updateBorder(false, user.seatId, gameState?.userNotes, user.username, user.userId),
        //         player.getSeat().setVisibility(false, false),
        //         player.setVisibility(false, true),
        //         statusUpdate(false, user.seatId, user.state, user.isSitOut),
        //       ])
        //     })
        //   )?.catch(onCatch)
        // }
        //
        // const openCards = params.openCards.map(normalizeCard)
        // const userSeats = seats
        //   .filter((seat: any) => seat.cards.length > 0 && (params.userSeatId === seat.seatId || seat.state !== 'fold'))
        //   .map((seat: any) => ({ seatId: seat.seatId, cards: seat.cards.map(normalizeCard) }))
        //
        // ;(async () => {
        //   try {
        //     await blocks.dealCards?.current?.dealCards(false, userSeats, params.userSeatId, theme.backCardType)
        //     await blocks.dealCards?.current?.openCards(false, userSeats, params.userSeatId, theme.frontCardType)
        //   } catch (err) {
        //     onCatch(err)
        //   }
        // })()
        //
        // const isCurrentUserFolded = seats.find(user => params.userSeatId === user.seatId && user.state === 'fold')
        // if (isCurrentUserFolded) {
        //   blocks.dealCards?.current?.dimCards(false, params.userSeatId).catch(onCatch)
        // }
        //
        // sharedComponents.tabs?.current?.updateTotalPotAmount(table.tableIndex, totalPotAmount, hideTotalPot || !gameState?.userSeated)
        //
        // Promise.all([
        //   // blocks.dealCards?.current?.openCards(false, userSeats, params.userSeatId),
        //   blocks.openCards?.current?.open(false, openCards, theme.frontCardType, theme.backCardType),
        //   blocks.bankChips?.current?.updateTotalPotAmount(false, totalPotAmount, hideTotalPot),
        //   blocks.bankChips?.current?.updatePotsAmounts(false, { pots, potsRit }, (value) => store.PokerTables.getFormattedBalance(value, gameState?.gameBigBlind, gameState?.isTourney)),
        //   blocks.userChips?.current?.betChips(false, userChips),
        // ])?.catch(onCatch)
        //
        // if (params.dealSeatId > -1) {
        //   blocks.dealer?.current?.getByIndex()?.show(false, params.dealSeatId)
        // }
        //
        // blocks.details?.current?.setData(params)?.catch(onCatch)
        //
        // table.getPlayerStats(gameState?.isTourney, params.userSeats.map(user => user.userId))
        //
      } else if (['table-reset', 'table-connect', 'table-closed'].includes(event) || syncTable) {

        let shouldAnimateOnReset = shouldAnimate
        flipCardResp = []

        if (event === 'table-connect' || syncTable) {
          shouldAnimateOnReset = false
          modals.dealAction?.current?.hide()
          modals.deal?.current?.hide()
        }

        // blocks.openCards?.current?.reset(shouldAnimate)

        potsRef.current = []
        potsRitRef.current = []
        chipsRef.current = []

        Promise.all([
          blocks.openCards?.current?.reset(shouldAnimateOnReset),
          blocks.rabbitCards?.current?.reset(),
          blocks.dealCards?.current?.reset(shouldAnimateOnReset),
          blocks.userChips?.current?.reset(shouldAnimateOnReset),
          blocks.bankChips?.current?.reset(shouldAnimateOnReset),
          blocks.rit?.current?.reset(shouldAnimateOnReset),
          blocks.timing?.current?.getByIndex()?.reset(shouldAnimateOnReset),
          sharedComponents.tabs?.current?.updateTotalPotAmount(table.tableIndex, 0, true),
          // Promise.all(blocks.winner?.current?.getAll((winner) => winner.reset(shouldAnimateOnReset)) || []),
          Promise.all(blocks.winner?.current?.getAll()?.map(async (winner) => {
            await winner.reset(shouldAnimateOnReset)
          }) || []),
          Promise.all(blocks.player?.current?.getAll()?.map(async (player) => {
            const status = player.getStatus()
            await Promise.all([
              player.handStrength(shouldAnimate, []),
              status.resetSitout(shouldAnimateOnReset),
              status.resetPlayerTurn(shouldAnimateOnReset),
              status.resetBlackout(shouldAnimateOnReset),
            ])
          }) || []),
          Promise.all(blocks.status?.current?.getAll()?.map(async (status) => {
            await status.reset(shouldAnimateOnReset)
          }) || [])
        ])?.catch(onCatch)

        garbageCollection()

        // blocks.player?.current?.clean(false, false, true)
        // !gameState?.isZoomGame && blocks.timing?.current?.getByIndex().hideExtraTimer()
        !gameState?.isZoomGame && blocks.timeExtra?.current?.hide(false)?.catch(onCatch)

        modals.handStrengthMeter.current?.reset()
        modals.hideAllActions()

        if (prvHandId) gameState?.setState({ lastGameResetHandId: prvHandId, openCards: [] })
        if (syncTable) table.initialize() // Sending initRequest again here, because we missed last 'table-reset' event

        if (event === 'table-closed') {
          setPlayerSeatEmpty(true)

          Promise.all(
            points.seats.map(async (_, seatId) => {
              const player = blocks.player?.current?.getByIndex(seatId)
              if (!player) return Promise.resolve()
              return Promise.all([
                player.setVisibility(false, false),
                player.getSeat().setVisibility(false, true)
              ])
            })
          )?.catch(onCatch)

          table?.setTableClosed(true)
          modals.tourneyMessage?.current?.show({ hideMessage: false, message: translate(`tableTourneyMessages.tableClosed`) })
          sharedComponents.tabs?.current?.hideTabCards(table.tableIndex, null)
          sharedComponents.tabs?.current?.toggleTabTimer(table.tableIndex, false, 0)
          modals.handStrengthMeter.current?.hide()
          modals.reJoin?.current?.hide()
          modals.zoomBuyIn?.current?.hide()
          modals.findingOpponents?.current?.hide()
          // blocks.timing?.current?.hideExtraTimer()
          blocks.timeExtra?.current?.hide(false)?.catch(onCatch)
          blocks.dealer?.current?.getByIndex()?.hide(false)?.catch(onCatch)
        }
      } else if (event === 'table-spinner-timing-show') {
        if (params.spinnerInfo.timerTime === 0) return

        const selfTimer = params.spinnerInfo.turnSeatId === gameState?.userSeatId

        if (selfTimer) {
          vibrate()
          play('playerTurn').then(() => {})
        }

        (async () => {
          try {
            // To not flip user in case of reconnecttion
            if (!params.isExtraTimer && params.spinnerInfo?.flipUser) {
              blocks.player?.current?.getByIndex(params.spinnerInfo.turnSeatId)?.flip(shouldAnimate)?.then(() => {})
            }
            await blocks.timing?.current?.getByIndex()?.show
            (
              shouldAnimate,
              params.spinnerInfo.turnSeatId,
              params.spinnerInfo.timerTime * 1000,
              selfTimer && function(currentTime) {

                if (currentTime === 5)
                  play('timeEnding', true).then(() => {})

                if (sharedComponents.tabs.current)
                  sharedComponents.tabs?.current?.setTabTimer(table.tableIndex, currentTime)

                if (params.isExtraTimer)
                  blocks.timeExtra?.current?.tick(currentTime)

              }
            )
          } catch (err) {
            onCatch(err)
          }
        })()

      } else if (event === 'table-spinner-timing-hide') {
        blocks.timing?.current?.getByIndex()?.hide()?.catch(onCatch)
      } else if (event === 'table-spinner-timing-stop') {
        const timing = points.timings.find(point => point.seatId === params.seatId)
        if (timing) {
          blocks.timing?.current?.getByIndex()?.hide()?.catch(onCatch)
        }
      } else if (event === 'table-dealer-show') {
        blocks.dealer?.current?.getByIndex()?.show(shouldAnimate, params.dealSeatId)?.catch(onCatch)
      } else if (event === 'table-dealer-hide') {
        blocks.dealer?.current?.getByIndex()?.hide(shouldAnimate)?.catch(onCatch)
      } else if (event === 'table-player-show') {
        if (params.userSeated) {
          // blocks.commonValues?.current?.setCurrentUserSeated(true)
          if (table.isTableAllInFold && store.AppStateStore.showAofInfoStackPopUp) {
            store.AppStateStore.updateAoFStackInfoPopUpCount()
            modals.tableInfo.current.show({
              header: translate('pokerTable.aofHeader'),
              message: [
                {
                  image: images['image_aof_rule_1'],
                  text: translate('pokerTable.aofRule1')
                },
                {
                  image: images['image_aof_rule_2'],
                  text: translate('pokerTable.aofRule2')
                },
                {
                  image: images['image_aof_rule_3'],
                  text: translate('pokerTable.aofRule3')
                },
                {
                  image: images['image_aof_rule_4'],
                  text: translate('pokerTable.aofRule3')
                }
              ],
              imageRatio: 3,
              imageWidth: 48,
              imageHeight: 48,
              headerBackground: images['image_aof_header_bg'],
              leftAlign: true,
              buttons: [
                { label: 'Okay', handler: () => modals.tableInfo.current?.hide() },
              ],
            })
          }
          else if (params.gameId === GAME_ID.SUPER_HOLD_EM && params.userSeated && store.AppStateStore.showSuperHoldemInfoStackPopUp && !store.AppStateStore.showAofInfoStackPopUp) {
            store.AppStateStore.updateSuperHoldemStackInfoPopUpCount()
            modals.tableInfo.current.show({
              header: translate('pokerTable.superHoldemHeader'),
              message: [
                {
                  image: images['image_super_rule_1'],
                  text: translate('pokerTable.superRule1')
                },
                {
                  image: images['image_super_rule_2'],
                  text: translate('pokerTable.superRule2')
                }
              ],
              imageRatio: 2,
              imageWidth: 100,
              imageHeight: 70,
              leftAlign: true,
              buttons: [
                { label: 'Okay', handler: () => modals.tableInfo.current?.hide() },
              ],
            })
          }
          currentUserSeatedRef.current = true
        }

        const stake = store.PokerTables.getFormattedBalance(params.joinSeat.stake, gameState?.gameBigBlind, gameState?.isTourney)
        const joinSeat = { ...params.joinSeat, stake }

        // blocks.player?.current?.show(time, joinSeat, gameState?.userNotes)
        if (currentUserSeatedRef.current || gameState?.isTourney || gameState?.isZoomGame) {
          setPlayerSeatEmpty(true)
        }

        const player = blocks.player?.current?.getByIndex(joinSeat.seatId)
        if (!player) return
        player.setUsername(joinSeat.username)
        player.setBalance(joinSeat.stake)
        player.setAvatar(joinSeat.avatarId)
        player.getSeat().setVisibility(shouldAnimate, false).then(() => {
          Promise.all([
            updateBorder(false, joinSeat.seatId, gameState?.userNotes, joinSeat.username, joinSeat.userId),
            player.setVisibility(shouldAnimate, true),
            statusUpdate(shouldAnimate, joinSeat.seatId, joinSeat.state, joinSeat.isSitOut),
          ])
        })?.catch(onCatch)
        table.getPlayerStats(gameState?.isTourney, [params.joinSeat.userId])
      } else if (event === 'table-player-status') {
        ['fold', 'check'].includes(params.status) && play(params.status)
        if (params.status === 'allin' && gameState?.isAllInFold && store.PokerTables.isDealerVoiceSelected) {
          play('allinVoice')
        } else if (params.status === 'fold' && gameState?.isAllInFold && store.PokerTables.isDealerVoiceSelected) {
          play('foldVoice')
        }
        const status = currentUserSeatedRef.current && params.status === 'none' ? 'empty' : params.status
        if (!table.newGameEngine) {
          // When a user disconnects and reconnects OGE is sending
          // action: "UserSeatActionResponse", "actionPerformed": "backaction"
          // the above event normally comes when user is in sitOut state and requests to join back the table
          // Remove this once it is fixed from server
          // JIRA Ticket - https://moonshinetechnology.atlassian.net/browse/GPN-109
          const user = gameState.userSeats.find(u => u.seatId === params.seatId)
          if (user && ['sb', 'bb', 'none'].includes(user.state) && params.status === 'waitingForBlinds') return
        }
        statusUpdate(shouldAnimate, params.seatId, status, params.isSitOut)
      } else if (event === 'table-player-hide') {

        if (params.seatId === -1) return

        if (params.userWasSeated) {
          // blocks.commonValues?.current?.setCurrentUserSeated(false)
          currentUserSeatedRef.current = false
        }

        // blocks.player?.current?.hide(time, params.seatId)
        setPlayerSeatEmpty(currentUserSeatedRef.current || gameState?.isTourney || gameState?.isZoomGame)

        const player = blocks.player?.current?.getByIndex(params.seatId)
        if (!player) return
        const winnerIndex = points.winners.findIndex((point) => point.seatId === params.seatId)
        Promise.all([
          player.getStatus().hide(shouldAnimate),
          player.setVisibility(shouldAnimate, false),
          player.getSeat().setVisibility(shouldAnimate, true),
          player.handStrength(shouldAnimate, []),
          winnerIndex !== -1 && blocks.winner?.current?.getByIndex(winnerIndex)?.hide(shouldAnimate)
        ])?.catch(onCatch)

      } else if (event === 'table-player-init') {
        let arePlayersVisible = true
        const seats = params.seats.map(user => {
          const stake = store.PokerTables.getFormattedBalance(user.stake, gameState?.gameBigBlind, gameState?.isTourney)
          return { ...user, stake }
        })
        // blocks.player?.current?.init(null, seats, gameState?.userNotes)

        setPlayerSeatEmpty(currentUserSeatedRef.current || gameState?.isTourney || gameState?.isZoomGame)

        Promise.all(
          seats.map(user => {
            const player = blocks.player?.current?.getByIndex(user.seatId)
            if (!player) return Promise.resolve()
            const animArray = [
              player.getSeat().setVisibility(false, true),
              statusUpdate(false, user.seatId, user.state, user.isSitOut),
              updateBorder(false, user.seatId, gameState?.userNotes, user.username, user.userId)
            ]
            if (!table.playersVisibleOnTable && arePlayersVisible) {
              arePlayersVisible = false
              animArray.splice(1, 0, player.setVisibility(false, true))
            }
            player.setUsername(user.username)
            player.setBalance(user.stake)
            player.setAvatar(user.avatarId)
            return Promise.all(animArray)
          })
        )?.catch(onCatch)
        !arePlayersVisible && table.setPlayersVisibility(true)

      } else if (event === 'table-player-init-clear') {
        shiftSeats(true, params.userSeatId)

        const seats = params.seats.map(user => {
          const stake = store.PokerTables.getFormattedBalance(user.stake, gameState?.gameBigBlind, gameState?.isTourney)
          return { ...user, stake }
        })

        // blocks.player?.current?.init(null, seats, gameState?.userNotes, true)
        setPlayerSeatEmpty(currentUserSeatedRef.current || gameState?.isTourney || gameState?.isZoomGame)

        Promise.all(
          points.seats.map(async (_, seatId) => {
            if (!seats.find(user => user.seatId === seatId)) {
              const player = blocks.player?.current?.getByIndex(seatId)
              if (!player) return Promise.resolve()
              return Promise.all([
                player.setVisibility(false, false),
                player.getSeat().setVisibility(false, true),
              ])
            } else {
              return null
            }
          })
        )?.catch(onCatch)

        Promise.all(
          seats.map(async user => {
            const player = blocks.player?.current?.getByIndex(user.seatId)
            if (!player) return Promise.resolve()
            player.setUsername(user.username)
            player.setBalance(user.stake)
            player.setAvatar(user.avatarId)
            return Promise.all([
              statusUpdate(false, user.seatId, user.state, user.isSitOut),
              player.getSeat().setVisibility(false, false),
              player.setVisibility(false, true),
              player.handStrength(false, []),
              updateBorder(false, user.seatId, gameState?.userNotes, user.username, user.userId),
            ])
          })
        )?.catch(onCatch)

      } else if (event === 'table-player-update') {
        const seats = params.seats.map(user => {
          const stake = store.PokerTables.getFormattedBalance(user.stake, gameState?.gameBigBlind, gameState?.isTourney)
          return { ...user, stake }
        })

        // blocks.player?.current?.update(time, seats)
        Promise.all(
          seats.map(async user => {
            const player = blocks.player?.current?.getByIndex(user.seatId)
            if (!player) return
            player?.setBalance(user.stake)
            if (['muck', 'sitOut'].includes(user.state) || user.isSitOut) {
              await statusUpdate(shouldAnimate, user.seatId, user.state, user.isSitOut)
            }
          })
        )?.catch(onCatch)
      } else if (event === 'table-zoom-players-show') {
        const seats = params.seats.map(user => {
          const stake = store.PokerTables.getFormattedBalance(user.stake, gameState?.gameBigBlind, gameState?.isTourney)
          return { ...user, stake }
        })

        const currentUserData = seats.find(user => user.seatId === params.userSeatId)

        if (!table.isTutorial && currentUserData) await blocks.player?.current?.showPlaceholder(currentUserData)

        shiftSeats(false, params.userSeatId)

        if (gameState?.isZoomGame) setPlayerSeatEmpty(true)

        Promise.all(blocks.player?.current?.getAll()?.map((player, seatId) => {
          const user = seats.find(seat => seat.seatId === seatId)
          if (user) {
            player.setUsername(user.username)
            player.setBalance(user.stake)
            player.setAvatar(user.avatarId)
            return Promise.all([
              updateBorder(shouldAnimate, user.seatId, gameState?.userNotes, user.username, user.userId),
              player.getSeat().setVisibility(false, true),
              player.setVisibility(false, true),
              statusUpdate(shouldAnimate, user.seatId, user.state, user.isSitOut),
            ])
          } else {
            return Promise.all([
              player.getSeat().setVisibility(shouldAnimate, true),
              player.setVisibility(shouldAnimate, false),
            ])
          }

        }))?.catch(onCatch)

        const otherUserSeats = seats.filter(user => user.seatId !== params.userSeatId)

        if (!table.isTutorial) {
          table.getPlayerStats(gameState?.isTourney, otherUserSeats.map(user => user.userId))
        }
      } else if (event === 'table-zoom-players-hide') {
        if (params.userWasSeated) {
          // blocks.commonValues?.current?.setCurrentUserSeated(false)
          currentUserSeatedRef.current = false
        }

        setPlayerSeatEmpty(currentUserSeatedRef.current || gameState?.isTourney || gameState?.isZoomGame)

        Promise.all(
          params.seatIds.map(async seatId => {
            const player = blocks.player?.current?.getByIndex(seatId)
            if (!player) return Promise.resolve()
            return Promise.all([
              player.getStatus().hide(false),
              player.setVisibility(shouldAnimate, false),
              player.getSeat().setVisibility(shouldAnimate, true),
            ])
          })
        )?.catch(onCatch)
      } else if (event === 'table-player-balance') {

        const userChips = params.betChipsInfo.map(user => {
          const balance = store.PokerTables.getFormattedBalance(user.balance, gameState?.gameBigBlind, gameState?.isTourney)
          return { ...user, balance }
        })

        // blocks.player?.current?.balance(userChips)
        userChips.forEach(({ seatId, balance }) => {
          blocks.player?.current?.getByIndex(seatId)?.setBalance(balance)
        })
      } else if (event === 'table-player-clean') {
        // blocks.player?.current?.clean(true, false, false)
        statusClean(false, true, false)
      } else if (event === 'table-player-extra-timer-show') {
        // blocks.timing?.current?.showExtraTimer(params.availableExtraTime)
        if (!table.isTutorial) {
          blocks.timeExtra?.current?.show(shouldAnimate, params.availableExtraTime)?.catch(onCatch)
        }
      } else if (event === 'table-player-extra-timer-hide') {
        // blocks.timing?.current?.hideExtraTimer()
        blocks.timeExtra?.current?.hide(shouldAnimate)?.catch(onCatch)
      } else if (event === 'table-player-update-balance') {
        const userChips = params.betChipsInfo.map(betChipUser => {
          const userCurrentBalance = gameState?.userSeats.find(user => user.seatId === betChipUser.seatId)?.stake || 0
          const balance = store.PokerTables.getFormattedBalance(betChipUser.balance + userCurrentBalance, gameState?.gameBigBlind, gameState?.isTourney)
          return { ...betChipUser, balance }
        })

        // blocks.player?.current?.balance(userChips)
        userChips.forEach(({ seatId, balance }) => {
          blocks.player?.current?.getByIndex(seatId)?.setBalance(balance)
        })
      } else if (event === 'table-move-chips-bet-chips') {
        play('betChips', true).then(() => {})
        const currentChipsArr = chipsRef.current
        params.betChipsInfo.forEach(chips => {
          const seatId = chips.seatId
          const findSeatIndex = currentChipsArr.findIndex(user => user.seatId === seatId)
          if (findSeatIndex !== -1) {
            chipsRef?.current?.splice(findSeatIndex, 1, chips)
          } else {
            chipsRef?.current?.push(chips)
          }
        })
        const userChips = params.betChipsInfo.map(user => {
          const amount = store.PokerTables.getFormattedBalance(user.amount, gameState?.gameBigBlind, gameState?.isTourney)
          return { ...user, amount }
        })

        blocks.userChips?.current?.betChips(shouldAnimate, userChips)?.catch(onCatch)
      } else if (event === 'table-move-chips-win-chips') {
        (async () => {
          try {
            // await blocks.bankChips?.current?.isWait()
            // await Promise.all([
            //   blocks.bankChips?.current?.winChips(shouldAnimate, params.winnerInfo),
            //   blocks.dealCards?.current.bump(shouldAnimate, params.winnerInfo),
            //   Promise.all(params.winnerInfo.map(({ seatId }) => blocks.player?.current?.getByIndex(seatId)?.bump(shouldAnimate)))
            // ])
            // await play('chipDistribution', false)
            const isSelfWinner = params.winnerInfo?.find(winner => winner.seatId === gameState?.userSeatId)
            await blocks.bankChips?.current?.winChips(shouldAnimate, params.winnerInfo, play, (isSelfWinner && gameState?.isAllInFold) ? 'winnerAof' : 'chipDistribution')
          } catch (err) {
            onCatch(err)
          }
        })()
      } else if (event === 'table-move-chips-collect-chips') {
        play('chipCollection').then(() => {})
        Promise.all([
          blocks.userChips?.current?.collectChips(shouldAnimate),
          blocks.bankChips?.current?.collectChips(shouldAnimate, chipsRef.current)
        ])?.catch(onCatch)
        chipsRef.current = []
      } else if (event === 'table-move-chips-update-pot-amounts') {
        potsRef.current = params.gamePots ? [...params.gamePots] : []
        potsRitRef.current = params.gamePotsRit ? [...params.gamePotsRit] : []
        const pots = params.gamePots ? [...params.gamePots] : []
        const potsRit = params.gamePotsRit ? [...params.gamePotsRit] : []

        blocks.bankChips?.current?.updatePotsAmounts(
          shouldAnimate,
          { pots, potsRit },
          (value) => store.PokerTables.getFormattedBalance(value, gameState?.gameBigBlind, gameState?.isTourney)
        )?.catch(onCatch)

      } else if (event === 'table-move-chips-update-total-pot-amount') {
        const totalPotAmount = store.PokerTables.getFormattedBalance(params.gameTotalPotAmount, gameState?.gameBigBlind, gameState?.isTourney)
        const hideTotalPot = params.gameTotalPotAmount === 0
        blocks.bankChips?.current?.updateTotalPotAmount(shouldAnimate, totalPotAmount, hideTotalPot)?.catch(onCatch)
        sharedComponents.tabs?.current?.updateTotalPotAmount(table.tableIndex, totalPotAmount, hideTotalPot || !gameState?.userSeated)
      } else if (event === 'table-chat-bubble-show' && !store.PokerTables.isChatBubbleHidden && !store.PokerTables.isChatMuteAll) {
        // For Voice
        const message = params.chatMessage.path ? `Voice Message ${params.chatMessage.voiceDuration}s` : params.chatMessage.message
        blocks.chatBubble?.current?.getByIndex(params.chatMessage.seatId)?.show(shouldAnimate, message)?.catch(onCatch)
      } else if (event === 'table-emoji-show') {
        if (!shouldAnimate) return null
        if (params.showOnAllPlayers && gameState?.isTourney) {
          Promise.all(
            gameState?.userSeats?.map(user => {
              return blocks.emoji?.current?.getByIndex(user.seatId)?.show(params.emojiId, params.emojiSeatId === gameState?.userSeatId)
            })
          )?.catch(onCatch)
        } else {
          blocks.emoji?.current?.getByIndex(params.emojiSeatId)?.show(params.emojiId, params.emojiSeatId === gameState?.userSeatId)?.catch(onCatch)
        }
      } else if (event === 'table-winner-show') {
        Promise.all(params.winnerInfo.map(async (winner, winnerIndex) => {

          let formattedProfit = store.PokerTables.getFormattedBalance(
            winner.winnerProfit,
            gameState?.gameBigBlind,
            gameState?.isTourney
          )

          formattedProfit = [0, '0', '0BB'].includes(formattedProfit) ? '' : `+${formattedProfit}`

          const visibility = blocks.player?.current?.getByIndex(winner.seatId)?.getVisibility()

          if (!visibility) {
            return null
          }

          await blocks.winner?.current?.getByIndex(winnerIndex)?.show(
            shouldAnimate,
            winner.seatId,
            formattedProfit,
            winner.isWinTheButton,
          )

        }))?.catch(onCatch)

      } else if (event === 'table-win-type-show') {
        Promise.all(params.winTypeInfo.map(async (user) => {
          const player = blocks.player?.current?.getByIndex(user.seatId)
          if (!player) return null
          if (!player?.getVisibility()) {
            return null
          }

          player?.handStrength(shouldAnimate, [user.winType, user.winTypeRIT])?.catch(onCatch)
        }))?.catch(onCatch)

      } else if (event === 'table-deal-cards-open-cards') {
        if (flipCardResp.length !== params.userCards.length) {
          flipCardResp = [...params.userCards]
          play('flipCard').then(() => {})
        }

        const userCards = params.userCards.map(({ seatId, cards }) => ({ seatId, cards: cards.map(normalizeCard) }))

        Promise.all([
          blocks.dealCards?.current?.openCards(shouldAnimate, userCards, gameState?.userSeatId, theme.frontCardType),
          statusClean(false, false, true)
        ])?.catch(onCatch)
      } else if (event === 'table-deal-cards-deal-cards') {
        play('cardsDeal').then(() => {})
        const setTableTabCards = () => {
          if (params.userCards.length) {
            sharedComponents.tabs?.current?.showTabCards(table.tableIndex, params.userCards, 75)
          }
        }

        const userSeats = params.userSeats
          .filter((seat: any) => seat.cards.length > 0 && (params.userSeatId === seat.seatId || seat.state !== 'fold'))
          .map((seat) => ({ seatId: seat.seatId, cards: seat.cards.map(normalizeCard) }))

        ;(async () => {
          try {
            await blocks.dealCards?.current?.dealCards(shouldAnimate, userSeats, params.userSeatId, theme.backCardType)
            await blocks.dealCards?.current?.openCards(shouldAnimate, userSeats, params.userSeatId, theme.frontCardType, setTableTabCards)
          } catch (err) {
            onCatch(err)
          }
        })()

      } else if (event === 'table-deal-cards-remove-cards') {
        // blocks.dealCards?.current?.removeCards(shouldAnimate, params.seatId)?.catch(onCatch)
        blocks.dealCards?.current?.removeCards(false, params.seatId)?.catch(onCatch)
      } else if (event === 'table-deal-cards-dim-cards') {
        blocks.dealCards?.current?.dimCards(shouldAnimate, params.seatId)?.catch(onCatch)
      } else if (event === 'table-rabbit-run-cards' && store.AppStaticConfigStore.rabbitCardsConfig?.rabbitCardsEnabled) {
        blocks.rabbitCards?.current?.initCards(theme, params)
      } else if (event === 'table-open-cards-open') {

        const numberOfCards = params.openCards.length

        if (numberOfCards === 5) play('river').then(() => {})
        else if (numberOfCards === 4) play('turn').then(() => {})
        else play('flop').then(() => {})

        const displayHandStrength = async () => { // Passing this as a callback so that hand strength will only update after table card animation completes
          if (!table?.newGameEngine) {
            if (params.handStrength) {
              modals.handStrengthMeter.current?.show(params.handStrength)
            } else {
              modals.handStrengthMeter.current?.hide()
            }
          }
        }
        const openCards = params.openCards.map(normalizeCard)
        gameState.setState({ openCards })
        blocks.openCards?.current?.open(shouldAnimate, openCards, theme.frontCardType, theme.backCardType, displayHandStrength, params.highlights).catch(onCatch)

      } else if (event === 'table-shift-seats') {
        shiftSeats(shouldAnimate, params.userSeatId)
      } else if (event === 'table-rit-show') {
        blocks.rit?.current?.show(shouldAnimate)?.catch(onCatch)
      } else if (event === 'table-rit-hide') {
        blocks.rit?.current?.hide(shouldAnimate)?.catch(onCatch)
      } else if (event === 'table-win-percentage') {

        const winPercentagesInfo = {}
        if (table?.newGameEngine) {
          for (const seatId in params.winPercentages) {
            const userInfo = gameState?.userSeats.find(user => user.seatId === Number(seatId))
            if (userInfo) winPercentagesInfo[seatId] = String(params.winPercentages[seatId])
          }
        } else {
          for (const user in params.winPercentages) {
            const userInfo = gameState?.userSeats.find(seat => seat.userId === Number(user))
            if (userInfo) winPercentagesInfo[userInfo.seatId] = String(params.winPercentages[user])
          }
        }
        let largest = 0
        let maxWinPercentSeatId = ''
        const counts = {}
        Object.keys(winPercentagesInfo).forEach((seatId) => {
          if (largest < Number(winPercentagesInfo[seatId])) {
            largest = Number(winPercentagesInfo[seatId])
            maxWinPercentSeatId = seatId
          }
          counts[winPercentagesInfo[seatId]] = (counts[winPercentagesInfo[seatId]] || 0) + 1
        })
        if (maxWinPercentSeatId && counts[winPercentagesInfo[maxWinPercentSeatId]] > 1) {
          maxWinPercentSeatId = ''
        }
        Promise.all(
          points.seats.map(async (point, seatIndex) => {
            if (winPercentagesInfo[seatIndex]) {
              const color = (Number(maxWinPercentSeatId) === seatIndex || winPercentagesInfo[seatIndex] >= 50)
              const text = `${winPercentagesInfo[seatIndex]}%`
              await blocks.dealCards?.current?.showPercentage(shouldAnimate, seatIndex, text, color)
            }
          })
        )?.catch(onCatch)
        // blocks.dealHandStrength?.current?.showPercentage(true, winPercentagesInfo)
      } else if (event === 'table-top-up-show-status') {
        const snackbarStatus = params?.isTopUpSuccess ? SNACKBAR_STATUS.SUCCESS : SNACKBAR_STATUS.REQUESTED
        store.ToasterStore.showSnackbar({
          status: snackbarStatus,
          error: `${params.topUpMessage}`,
        }, { translate: false, priority: ToasterPriority.HIGH })
      } else if (event === 'table-rebuy-status') {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.REQUESTED,
          error: `${params.reBuyMessage}`,
        }, { translate: false, priority: ToasterPriority.HIGH })
      } else if (event === 'table-add-on-status') {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.REQUESTED,
          error: `${params.addOnMessage}`,
        }, { translate: false, priority: ToasterPriority.HIGH })
      } else if (event === 'table-user-update-player-notes') {
        const { userName, userId, userNotes } = params
        const { userSeats = [] } = gameState
        const currentUser = userName ? userSeats.find(seat => seat.username === userName) : userSeats.find(seat => seat.userId === userId)
        // blocks.player?.current?.updateBorder(currentUser?.seatId, params)
        updateBorder(shouldAnimate, currentUser?.seatId, userNotes, userName, userId)
      } else if (event === 'table-set-user-avatar') {
        if (table.userSeated && gameState?.userSeats) {
          const currentUser = gameState?.userSeats.find(seat => seat.seatId === gameState?.userSeatId)
          if (currentUser) currentUser.avatarId = params // Updating avatarId in game state also
          // blocks.player?.current?.updateAvatar({
          //   seatId: gameState?.userSeatId,
          //   avatarId: params,
          // })
          blocks.player?.current?.getByIndex(gameState?.userSeatId)?.setAvatar(params)
        }
      } else if (event === 'table-bounty-show') {
        const bountyChipsArr = params.seats.map(seat => {
          const bountyAmount = convertNumberToCommasKLC(
            seat.bountyAmount,
            true,
            false,
            true,
          )
          return { ...seat, bountyAmount }
        })
        Promise.all(
          bountyChipsArr.map((bounty) => {
            const bountyChip = blocks.player?.current?.getByIndex(bounty.seatId)?.getBountyChip()
            if (bounty.showBounty) {
              return bountyChip.show(shouldAnimate, bounty.bountyAmount)
            }
            return bountyChip.hide(shouldAnimate)
          })
        )?.catch(onCatch)
      } else if (event === 'table-bounty-hide-chip') {
        blocks.player?.current?.getByIndex(params.seatId)?.getBountyChip()?.hide(shouldAnimate)?.catch(onCatch)

      } else if (event === 'table-player-hand-strength-meter-show') {
        if (store.PokerTables.isShowHandStrengthSelected) {
          modals.handStrengthMeter.current?.show(params.handStrength)
        }
      } else if (event === 'table-player-hand-strength-meter-hide') {
        modals.handStrengthMeter.current?.hide()
      } else if (event === 'table-player-highlight-cards') {
        store.AppStaticConfigStore?.highlightCardsConfig?.enabledGameIds?.includes(table.gameId) && blocks.openCards?.current?.highlightCards(params.bestHandCards.map(normalizeCard))
        store.AppStaticConfigStore?.highlightCardsConfig?.enabledGameIds?.includes(table.gameId) && blocks.dealCards?.current?.highlightCards(params.bestHandCards.map(normalizeCard))
      }

      // -------------------------------------- Modals Events ------------------------------------- //

      else if (event === 'table-player-action-show') {
        if (params.userStatus === 'none') {
          modals.raiseAction?.current?.hide()
        }
        if (modals.raiseAction.current && !modals.raiseAction?.current?.isRaiseActionVisible()) {
          // TODO: - Remove this, when server sends 'game.auto_post_bb' event for hiding Post Blind button
          modals.postBlinds.current?.hide()
          modals.playerAction?.current?.show(params)
          modals.raiseAction?.current?.setData(params)
          trackPlotlineEvent(PLOTLINE_EVENTS.GAME_TABLE_ACTION_BUTTONS_SHOWN, {
            table_id: table?.roomId,
            list_type: getGameListType(gameState),
            game_type: GameVariants[gameState?.gameId],
            big_blind: gameState.gameBigBlind,
            room_id: table.roomId
          })
        }
      } else if (event === 'table-player-tutorial-action-show') {
        if (params.userStatus === 'none') {
          modals.raiseAction?.current?.hide()
        }
        if (modals.raiseAction.current && !modals.raiseAction?.current?.isRaiseActionVisible()) {
          modals.playerTutorialAction?.current?.show(params)
          modals.raiseAction?.current?.setData(params)
        }
      } else if (event === 'table-zoom-game-user-action') {
        if (!params.actionIdList || (params.actionIdList.length === 1 && params.actionIdList.includes(3))) {
          modals.advanceAction?.current?.hideZoomAction()
        }
        const stake = gameState?.userSeats.find(user => user.seatId === gameState?.userSeatId)?.stake || 0
        if (!gameState?.isSitOut && stake > 0) { // Checking if user has gone all in then do not show advance buttons, this implementation should be shifted to backend
          modals.advanceAction?.current?.showZoomGameActions(params)
        }
      } else if (event === 'table-player-action-hide') {
        modals.playerAction?.current?.hide()
        modals.playerTutorialAction.current?.hide()
        modals.raiseAction?.current?.hide()
      } else if (event === 'table-player-advance-action-show') {
        const stake = gameState?.userSeats.find(user => user.seatId === gameState?.userSeatId)?.stake || 0
        if (!gameState?.isSitOut && stake > 0) { // Checking if user has gone all in then do not show advance buttons, this implementation should be shifted to backend
          // TODO: - Remove this, when server sends 'game.auto_post_bb' event for hiding Post Blind button
          modals.postBlinds.current?.hide()
          modals.advanceAction?.current?.show(params)
        }
      } else if (event === 'table-player-advance-action-hide') {
        modals.advanceAction?.current?.hide()
        // TODO: To check: Why was this added, below line causes raise action to disappear when user's extra time starts
        // modals.raiseAction?.current?.hide()
      } else if (event === 'table-zoom-game-advance-action-hide') {
        modals.advanceAction?.current?.hideAdvanceActions()
      } else if (event === 'table-player-advance-action-reset-checkbox') {
        modals.advanceAction?.current?.reset()
      } else if (event === 'table-tourney-message-show') {
        const isSng = gameState?.isSng
        if (isSng && params.gameTableMessagesDetails) {
          const messageId = params.gameTableMessagesDetails?.id
          if (messageId === 304) {
            params.gameTableMessagesDetails.message = translate(`sitAndGo.sitAndGoFinished`)
          } else if (messageId === 310) {
            params.gameTableMessagesDetails.headerLabel = translate(`sitAndGo.sitAndGoCancelled`)
            params.gameTableMessagesDetails.message = translate(`sitAndGo.sitAndGoCancelledDesc`)
          } else if (messageId === 312) {
            params.gameTableMessagesDetails.headerLabel = translate(`sitAndGo.sitAndGoReschedule`)
            params.gameTableMessagesDetails.message = translate(`sitAndGo.sitAndGoRescheduleDesc`)
          } else if (messageId === 313) {
            params.gameTableMessagesDetails.headerLabel = translate(`sitAndGo.sitAndTimesUp`)
            params.gameTableMessagesDetails.message = translate(`sitAndGo.sitAndTimesUpDesc`)
          }
        }
        modals.tourneyMessage?.current?.show(params.gameTableMessagesDetails)
      } else if (event === 'table-tourney-message-hide') {
        modals.tourneyMessage?.current?.hide(params?.isFinalBubble)
      } else if (event === 'table-tourney-break-show') {
        modals.tourneyBreak?.current?.show(params.gameTableMessagesDetails)
      } else if (event === 'table-tourney-break-hide') {
        modals.tourneyBreak?.current?.hide()
      } else if (event === 'table-tourney-break-timer-set') {
        modals.tourneyBreak?.current?.setTimer(params.tourneyBreakTimer)
      } else if (event === 'table-tourney-winner-show') {
        modals.bounty?.current?.show(params.gameTourneyWinnerDetails)
      } else if (event === 'table-tourney-bounty-show') {
        modals.bounty?.current?.show(params)
      } else if (event === 'table-add-on-action-show') {
        modals.addOnAction?.current?.show()
      } else if (event === 'table-add-on-action-hide') {
        modals.addOnAction?.current?.hide()
      } else if (event === 'table-add-on-modal-show') {
        modals.addOn?.current?.show(params.gameAddOnDetails)
      } else if (event === 'table-add-on-modal-hide') {
        modals.addOn?.current?.hide()
      } else if (event === 'table-rejoin-show') {
        // TODO: - Remove this, when server sends 'game.auto_post_bb' event for hiding Post Blind button
        modals.postBlinds.current?.hide()
        modals.reJoin?.current?.show(params.isAutoSitout)
      } else if (event === 'table-rejoin-hide') {
        modals.reJoin?.current?.hide()
      } else if (event === 'table-post-blinds-show') {
        if (table.newGameEngine || gameState?.userSeats.length > 2) {
          modals.postBlinds?.current?.show(params)
        }
      } else if (event === 'table-post-blinds-hide') {
        modals.postBlinds?.current?.hide()
      } else if (event === 'table-waiting-list-show') {
        // Sometime BE is not handling this case
        if (table?.newGameEngine && !store.AppStaticConfigStore.joinWaitListConfig?.enabledForNGE) {
          return
        }

        if (!gameState?.userSeated && (gameState?.userSeatId === -1 || gameState?.userSeatId === null) && gameState?.userSeats.length === gameState?.gameNumberOfSeats) {
          modals.joinWaitingList?.current?.show(params)
        }
      } else if (event === 'table-waiting-list-hide') {
        modals.joinWaitingList?.current?.hide()
      } else if (event === 'table-rebuy-show') {
        modals.rebuy?.current?.show(params.gameReBuyDetails)
      } else if (event === 'table-rebuy-hide') {
        modals.rebuy?.current?.hide()
      } else if (event === 'table-common-message-show') {
        const topUpAction = () => {
          modals.commonMessage.current?.hide()
          sharedComponents.topUp.current?.show(gameState)
        }

        const zoomBuyIn = () => {
          modals.commonMessage.current?.hide()
          modals.zoomBuyIn.current?.show(params.zoomBuyIn)
        }
        const roomId = table.roomId
        const leaveSeatAction = () => {
          try {
            const table = store.PokerTables.openTables?.find((table) => table.roomId === roomId)
            table.quitLobby(gameState?.userSeatId)
            modals.commonMessage.current?.hide()
          } catch (error) {
            console.log('ERROR leaveSeatAction', error)
          }
        }
        params.gameTableMessagesDetails.topUpAction = params.zoomBuyIn ? zoomBuyIn : topUpAction
        params.gameTableMessagesDetails.leaveSeatAction = leaveSeatAction
        modals.commonMessage.current?.show(params.gameTableMessagesDetails)
      } else if (event === 'table-block-user') {
        modals.buyIn?.current?.hide()
        modals.commonMessage?.current?.show(params)
      } else if (event === 'table-details-set-data') {
        blocks.details?.current?.setData(params)?.catch(onCatch)
      } else if (event === 'table-details-set-server-name') {
        blocks.details?.current?.setServerName(params.serverAddress)
      } else if (event === 'table-buy-in-open') {
        modals.buyIn.current.show(gameState, null, true, table.tableIndex)
      } else if (event === 'table-buy-in-hide') {
        modals.buyIn.current.hide()
      } else if (event === 'table-zoom-buy-in-open') {
        modals.zoomBuyIn?.current?.show(params)
      } else if (event === 'table-zoom-buy-in-hide') {
        modals.zoomBuyIn?.current?.hide(params.handleModal)
      } else if (event === 'table-deal-making-get-data') {
        const isDealMaking = gameState?.isDealMaking
        if (isDealMaking) {
          (table as PokerTableView).c.getDealMakingData(false)
        }
      } else if (event === 'table-deal-making-action-show') {
        modals.dealAction?.current?.show()
      } else if (event === 'table-deal-making-action-hide') {
        modals.dealAction?.current?.hide()
      } else if (event === 'table-deal-making-list-show') {
        modals.deal?.current?.show(params)
      } else if (event === 'table-deal-making-list-update') {
        modals.deal?.current?.updateData(params)
      } else if (event === 'table-deal-making-list-hide') {
        modals.deal?.current?.hide()
      } else if (event === 'table-deal-making-message-show') {
        const isSng = gameState?.isSng
        if (isSng && params) {
          const messageId = params?.id
          if (messageId === 323) {
            params.message = translate(`sitAndGo.tourneyFinishOnDealSuccessful`)
          } else if (messageId === 324) {
            params.message = translate(`sitAndGo.dealUnsuccessful`)
          }
        }
        modals.dealMessage?.current?.show(params)
      } else if (event === 'table-deal-making-message-hide') {
        modals.dealMessage?.current?.hide()
      } else if (event === 'table-player-tab-timer-show') {
        sharedComponents.tabs?.current?.toggleTabTimer(table.tableIndex, true)
        table.setTableTabTimer(true)
      } else if (event === 'table-player-tab-timer-hide') {
        if (!gameState?.isBuyInOpen) {
          sharedComponents.tabs?.current?.toggleTabTimer(table.tableIndex, false)
        }
        table.setTableTabTimer(false)
      } else if (event === 'table-player-tab-cards-show') {
        sharedComponents.tabs?.current?.showTabCards(table.tableIndex, params.userCards, 75)
      } else if (event === 'table-player-tab-cards-hide') {
        sharedComponents.tabs?.current?.hideTabCards(table.tableIndex, 75)
      } else if (event === 'table-chat-message') { // Confirm this logic
        const { userId } = store.AuthStore
        if ((userId === params.chatMessage.userId) ||
          (!store.PokerTables.isChatMuteAll && !(params.chatMessage.seatId === -1 && store.PokerTables.isSpectatorChatMuted))) {
          gameState?.setState({ chatMessages: [params.chatMessage, ...(gameState.chatMessages || [])].slice(0, 20) })
          sharedComponents.chat?.current?.addMessage()
        }
      } else if (event === 'table-user-seated') {
        table.setUserSeated(params.userSeated)
        if (table.gameId === GAME_ID.SUPER_HOLD_EM && params.userSeated && store.AppStateStore.showSuperHoldemInfoStackPopUp && !store.AppStateStore.showAofInfoStackPopUp) {
          store.AppStateStore.updateSuperHoldemStackInfoPopUpCount()
          modals.tableInfo.current.show({
            header: translate('pokerTable.superHoldemHeader'),
            message: [
              {
                image: images['image_super_rule_1'],
                text: translate('pokerTable.superRule1')
              },
              {
                image: images['image_super_rule_2'],
                text: translate('pokerTable.superRule2')
              }
            ],
            imageRatio: 2,
            imageWidth: 100,
            imageHeight: 70,
            leftAlign: true,
            buttons: [
              { label: 'Okay', handler: () => modals.tableInfo.current?.hide() },
            ],
          })
        }
      } else if (event === 'table-final-table') {
        const finalTableThemeId = gameState?.finalTableThemeId || 0
        sharedComponents.desk.current[table.roomId]?.setNativeProps({ source: tableDesks[`tourneyDesk${finalTableThemeId}`] })
        sharedComponents.background.current[table.roomId]?.setNativeProps({ source: tableBackgrounds[`tourneyBackground${finalTableThemeId}`] })
      } else if (event === 'table-update-theme') {
        const { tableThemeId } = params
        sharedComponents.desk.current[table.roomId]?.setNativeProps({ source: tableDesks[`tourneyDesk${tableThemeId}`] })
        sharedComponents.background.current[table.roomId]?.setNativeProps({ source: tableBackgrounds[`tourneyBackground${tableThemeId}`] })
      } else if (event === 'table-throw-objects-show') {
        if (!shouldAnimate) return null
        blocks.emoji?.current?.getByIndex(params.fromSeatId)?.throw(params.toSeatId, params.objectId)?.catch(onCatch)
      } else if (event === 'table-throw-objects-hide') {
        blocks.emoji?.current?.getByIndex(params.seatId)?.hide()?.catch(onCatch)
      } else if (event === 'table-throw-objects-message') {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: `${params.message}`,
        }, { translate: false, priority: ToasterPriority.HIGH })
      } else if (event === 'table-closed-message') {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: `${params.message}`,
        }, { translate: false })
      } else if (event === 'table-zoom-exit') {
        sharedComponents.menu?.current?.exitZoomTable()
      } else if (event === 'table-show-finding-opponents') {
        modals.findingOpponents?.current?.show()
      } else if (event === 'table-hide-finding-opponents') {
        modals.findingOpponents?.current?.hide()
      } else if (event === 'table-zoom-update-hand-id') {
        modals.handId?.current?.updateHandId(params.message)
      } else if (event === 'table-player-zoom-fold') {
        // TODO: [AVNEET] Remove when tested (moved this logic to play when showing finding opponents modal)
        // play('zoomFastFold').then(() => {})
      } else if (event === "table-common-message-modal-hide") {
        modals.commonMessage?.current?.hide()
      } else if (event === 'table-details-show-leaderboard-data') {
        blocks.details.current?.showLeaderboardData(params)
      } else if (event === 'table-show-narrator-modal') {
        modals.narratorText?.current?.show()
      }
      else if (event === 'table-show-change-narrator-text') {
        if (params.text) {
          modals.narratorText?.current?.updateText(params)
        }
      } else if (event === 'table-show-hand-rank') {
        modals.handStrengthMeter.current?.handleShowHandRankModal(params)
      } else if (event === 'table-show-review-hand-ranking') {
        modals.reviewHandRanking?.current?.show()
      } else if (event === 'table-hide-review-hand-ranking') {
        modals.reviewHandRanking?.current?.hide()
      } else if (event === 'table-player-change-raise-amount') {
        store.PokerTables.activeTable?.setRaisedAmount?.(params)
      } else if (event === 'table-show-your-seat-image') {
        blocks.details.current?.toggleYourSeatImage(params)
        blocks.details.current?.rotate()
      } else if (event === 'table-show-hand-strength-meter') {
        modals.handStrengthMeter.current?.show()
      } else if (event === 'table-close-tutorial') {
        modals.closeTutorial?.current?.closeTutorial(params.tutorialClosedManually, params.navigateToHome)
      } else if (event === 'table-highlight-user-cards-update') {
        blocks.dealCards?.current?.highlightCards(params.highlights)
      } else if (event === 'table-tutorial-reset-audio') {
        modals.narratorText?.current?.resetHandler()
      } else if (event === 'table-mute-unmute-audio') {
        modals.narratorText?.current?.handleMuteUnmuteAudio(params.volume)
      } else if (event === 'table-tutorial-toggle-next-button') {
        if (params.show) {
          store.PokerTables.activeTable?.setShowNextButton?.(true)
        } else {
          store.PokerTables.activeTable?.setShowNextButton?.(false)
        }
      } else if (event === 'table-show-tooltip') {
        modals.tooltip?.current?.show(params)
      } else if (event === 'table-hide-tooltip') {
        modals.tooltip?.current?.hide()
      } else if (event === 'table-show-arrows') {
        modals.tableTutorialAnimations?.current?.showArrowLottie()
      } else if (event === 'table-hide-arrows') {
        modals.tableTutorialAnimations?.current?.hideArrowLottie()
      } else if (event === 'table-show-flop-placeholder') {
        modals.tableTutorialAnimations?.current?.showFlopPlaceholder()
      } else if (event === 'table-show-turn-placeholder') {
        modals.tableTutorialAnimations?.current?.showTurnPlaceholder()
      } else if (event === 'table-show-river-placeholder') {
        modals.tableTutorialAnimations?.current?.showRiverPlaceholder()
      } else if (event === 'table-hide-placeholders') {
        modals.tableTutorialAnimations?.current?.hidePlaceholders()
      } else if (event === 'table-show-first-hand-ending-modal') {
        modals.tutorialSecondHand?.current?.show()
      } else if (event === 'table-hide-first-hand-ending-modal') {
        modals.tutorialSecondHand?.current?.hide()
      } else if (event === 'table-animate-dealer') {
        // blocks.dealer?.current?.getByIndex()?.scaleUp()?.catch(onCatch)
      } else if (event === 'table-toggle-pause-gameplay') {
        if (params.show) {
          store.PokerTables.activeTable?.setShowPauseButton?.(true)
        }
        else {
          store.PokerTables.activeTable?.setShowPauseButton?.(false)
        }
      } else if (event === 'table-tutorial-toggle-audio') {
        modals.narratorText?.current?.toggleAudio(params)
      }
    } catch (e) {
      console.log(`Error in use game events roomId: ${table.roomId}`, event, params, e)
      Sentry.log(`Error in use game events roomId: ${table.roomId} - ${e} - ${JSON.stringify({ event, params })}`)
    }

  }, [table, table?.c?.gameState])

  return {
    handleMain: (event, params) => handleMain(event, params)
  }

}
