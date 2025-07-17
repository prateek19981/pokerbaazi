import { AllInClubMembershipBenefits, aicGameComponentMakeStyles } from '@components'
import { autorun } from 'mobx'
import { onSnapshot } from 'mobx-state-tree'
import { useCallback, useEffect, useRef } from 'react'

import { CURRENT_SEAT_STATE, GAME_ID, GAME_MESSAGES, GameVariants, SEAT_SHIFT_PROGRESS, SNACKBAR_STATUS, ToasterPriority, TOURNEY_MESSAGES, TourneyMicroNotificationType } from '@constants'
import { IAICMemberData, PokerTableType, StatsUsersInterface, useStores } from '@models'
import {
  DATE_FORMAT,
  ErrorHandler,
  FLOP_STATE,
  formatDate,
  GAME_TYPE,
  GamePots,
  GameState,
  IDealMakingInfo,
  IDynamicLobbyData,
  IDynamicLobbyTopRanks,
  IEquites,
  INGEGameConfig,
  IRebuyTimerData,
  ITourneyBreakData,
  IUserDynamicLobbyData,
  Logger,
  NGE_TOURNEY_MESSAGES,
  RoundName
} from '@services'
import { colors } from '@theme'
import { translate } from '@translate'
import {
  AppHaptics,
  AudioPlayer,
  convertNumberToCommasKLC,
  customClearTimeout,
  ExpoAudioPlayer,
  GameLobbyUtils,
  getGameListType,
  images,
  PLOTLINE_EVENTS,
  ReanimatedUtils,
  SoundType,
  TRACK_EVENTS,
  trackEventCleverTap,
  trackPlotlineEvent
} from '@utils'

import { SPLASH_TAB_TYPE } from '../../poker-table-main/components'
import { BlockDealStatusRef, BlockPlayerRef } from '../blocks'
import { StatusLabelsRef } from '../blocks/block-player/status-labels/status-labels'
import { IBlockPlaceholderData } from './use-game-blocks'
import { PlayerPoints, SeatShiftAnimationType } from './use-game-points'

import { getImage, SoundAssetType, SoundAssets, CardType } from '@assets'
import { CurrentTheme } from '../../../../models/poker-tables/poker-table-view-new'
import { MESSAGE_TYPE } from '../../poker-modals/poker-modal-chat/poker-modal-chat.props'
import { PokerModalUserInfoUtils } from '../../poker-modals/poker-modal-user-info/poker-modal-user-info.utils'
import { WinnerDataInterface, WinnerPopupType } from '../../poker-modals/poker-modal-winner-popup/poker-modal-winner-popup.types'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { PokerGameUtils } from '../../poker-table-main/utils'
import { EV_KEYS, RITType } from '../../poker-modals'
import { EvCashout, SharedSplashItem } from '../blocks/block-player/components'
import { getTheme, TableThemeType } from '../assets'

const getPots = (pots: number[] = [], potsRIT: number[] = [], potsRIT2: number[] = [], potsDoubleBoard: number[] = [], bigBlind: number = 1, isStackBB: boolean = false): (string | number)[] => {
  const finalPots: (string | number)[] = []
  if (pots?.length) {
    pots.forEach(pot => finalPots.push(PokerGameUtils.getFormattedGameBalance(pot, bigBlind, isStackBB)))
  }
  if (potsRIT?.length) {
    potsRIT.forEach(pot => finalPots.push(PokerGameUtils.getFormattedGameBalance(pot, bigBlind, isStackBB)))
  }
  if (potsRIT2?.length) {
    potsRIT2.forEach(pot => finalPots.push(PokerGameUtils.getFormattedGameBalance(pot, bigBlind, isStackBB)))
  }
  if (potsDoubleBoard?.length) {
    potsDoubleBoard.forEach(pot => finalPots.push(PokerGameUtils.getFormattedGameBalance(pot, bigBlind, isStackBB)))
  }

  return finalPots
}

const getBetRoundNameForRabbitCards = (cardLength: number, isDoubleBoard: boolean): string => {
  let PREFLOP = 5
  let FLOP = 2
  let TURN = 1

  if (isDoubleBoard) {
    PREFLOP = 10
    FLOP = 4
    TURN = 2
  }

  switch (cardLength) {
    case PREFLOP:
      return 'pre_flop'
    case FLOP:
      return 'flop'
    case TURN:
      return 'turn'
    default:
      return 'unknown'
  }
}

export interface ChipsRef {
  seatId: number
  amount: number
}

export const useGameEvents = (table: PokerTableType, points: PlayerPoints, blocks, modals, sharedComponents: SharedComponentsRef) => {

  const store = useStores()
  const potsRef = useRef<number[]>([])
  const chipsRef = useRef<ChipsRef[]>([])
  const currentUserSeatedRef = useRef<boolean>(false)
  const playShowdownSoundRef = useRef<boolean>(true)
  const ftThemeChangeTimeoutRef = useRef<Timeout>(null)

  const isOutsEnabled = store.AppStaticConfigStore.isOutsEnabled(table.newGameEngine)
  const { outsTooltipCount = 2 } = store.AppStaticConfigStore.gameTableConfig?.equityConfig || {}
  const megaSplashNotificationThresholdBB = store.AppStaticConfigStore.splashThePotConfig?.megaSplashNotificationThresholdBB || 100
  const { showPlayerEliminationAnimation = false, isITMAnimationEnabled = false, isBubbleAnimationEnabled = false } = store.AppStaticConfigStore.tournamentConfig || {}
  const {
    duration: tournamentNudgeDuration = 3000,
    enabled: isTournamentNudgeEnabled = false,
    showStarPlayerJoined = false,
    showYouAreInITM = false,
    showLateRegFinished = false
  } = store.AppStaticConfigStore.tournamentConfig?.tournamentNudgeConfig || {}

  const updateTourneyTheme = useRef((delay: number, from: string, duration?: number) => {
    if (delay > 0) {
      customClearTimeout(ftThemeChangeTimeoutRef.current)
      ftThemeChangeTimeoutRef.current = setTimeout(() => {
        table?.updateTourneyTheme(from, duration)
      }, delay)
    } else {
      table?.updateTourneyTheme(from, duration)
    }
  }).current

  const play = useCallback((sound: SoundType, force = false, allowInactiveTable = false) => {
    try {
      if ((table.isAudible || (allowInactiveTable && table.isSoundAllowed)) && !store.isAppMinimized) {
        AudioPlayer.playSound(sound, force)
      }
    } catch (err) {
      Logger.error(`Cannot play sound: ${err}`, err)
    }
  }, [table])

  const playRemoteAudio = useCallback((soundAsset: SoundAssetType, allowInactiveTable = false, isLooping = false): void => {
    try {
      if (soundAsset) {
        const soundUrl: string = SoundAssets[soundAsset].uri
        if (soundUrl && (table.isAudible || (allowInactiveTable && table.isSoundAllowed)) && !store.isAppMinimized) {
          ExpoAudioPlayer.loadAndPlayRemote(soundUrl, true, isLooping)
        }
      }
    } catch (err) {
      Logger.error(`Cannot play remote sound - soundAsset - ${soundAsset} - soundUrl - ${SoundAssets[soundAsset]?.uri} - error - ${err}`, JSON.stringify(err))
    }
  }, [table])

  const vibrate = useCallback((allowInactiveTable = false) => {
    try {
      if ((table.canVibrate || (allowInactiveTable && table.isVibrationAllowed)) && !store.isAppMinimized) {
        AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Heavy)
      }
    } catch (err) {
      Logger.error(`Cannot vibrate: ${err}`, err)
    }
  }, [table])

  const shiftSeats = async (seatId: number, animate: boolean): Promise<void> => {

    if (seatId === null || seatId === undefined || seatId < 0) {
      return
    }

    try {

      if (animate) table.setShiftSeats(SEAT_SHIFT_PROGRESS.IN_PROGRESS)

      await points.shiftSeats(seatId, animate ? SeatShiftAnimationType.Orbiting : undefined)

      blocks.dealCards?.current?.hidePercentage()
      blocks.chatBubble?.current?.getAll()?.forEach(bubble => bubble?.hide?.())
      blocks.emoji?.current?.getAll()?.forEach(emoji => emoji?.reset?.())

      table.isAnimationShiftSeats && table.setShiftSeats(SEAT_SHIFT_PROGRESS.COMPLETED)

    } catch (err) {
      Logger.error(`Shift Seats: ${err}`, err)
    }

  }

  const updateBorder = (seatId: number, userId?: number) => {
    const colorRegex = /^#([0-9A-F]{3}){1,2}$/i

    const gameState = table?.c?.gameState

    if (gameState?.gameAnonymous) {
      return
    }

    const player = blocks.player?.current?.getByIndex(seatId)
    if (!player) return

    const note = store.PokerTables.playerNotes[userId || 0]
    if (note) {
      if (note.color && colorRegex.test(note.color)) {
        player.updateBorder(note.color)
      } else if (note?.color === '') {
        player.updateBorder()
      }

      player.getStatus().setNoteVisibility(!!note.note)
    } else {
      player.updateBorder()
    }
  }

  const statusUpdate = (seatId, status = '', isSitOut = false) => {
    try {
      const player = blocks.player?.current?.getByIndex(seatId)

      if (!player) return

      const playerStatus = player.getStatus()

      const { playerTurnValue } = playerStatus.getVariables()

      if (playerTurnValue.current === 'fold' && (status === 'rejoin' || status === 'inuse')) return

      if ((playerTurnValue.current === 'sitOut' || !isSitOut) && status === 'rejoin') {
        status = 'none'
      }

      if (['none', 'empty', 'reserved'].includes(status)) {
        player.getSeat().setType(status)
      }

      if (['fold', 'waitingForBlinds', 'sitOut', 'disconnectedNotPlaying'].includes(status) || isSitOut) {
        if (player.getVisibility()) {
          playerStatus.showBlackout(true)
        }
      } else {
        playerStatus.showBlackout(false)
      }

      if (playerTurnValue.current === status && status !== 'none') return

      if (['call', 'fold', 'raise', 'allin', 'check', 'straddle', 'sb', 'bb', 'muck', 'waitingForBlinds', 'waitingForRebuy'].includes(status)) {
        playerStatus.showPlayerTurn(status)
      } else if (['extraTime', 'disconnectedTime'].includes(status)) {
        playerStatus.showPlayerTurn(status)
      }
      if (status === 'none' && playerTurnValue.current === 'waitingForBlinds') {
        playerStatus.showPlayerTurn(false)
      }

      if (table?.isTourney && table?.newGameEngine && ['call', 'fold', 'raise', 'allin', 'check', 'straddle', 'sb', 'bb'].includes(status)) {
        // In case of tournaments, folded & sitout user should have both sitout badge and fold tag
        // Do Nothing
      } else if (['call', 'fold', 'raise', 'allin', 'check', 'straddle', 'sb', 'bb', 'muck', 'waitingForBlinds', 'waitingForRebuy', 'none'].includes(status)) {
        playerStatus.showBadge(false)
      }
      if ((['sitOut'].includes(status) || isSitOut) && player.getVisibility()) {
        playerStatus.showBadge(true)
      }

      if (status === 'disconnectedNotPlaying' && player.getVisibility()) {
        playerStatus.showBadge(true, 'disconnect')
      }

    } catch (error) {
      Logger.error(`UseGameEvents::statusUpdate - error: ${error}`, error)
    }
  }

  const statusClean = (roundResp = false, flipResp = false) => {

    const players = blocks.player?.current?.getAll()
    if (!players?.length) {
      return
    }

    players.forEach((player) => {
      const playerStatus = player.getStatus()
      const { playerTurnValue } = playerStatus.getVariables()

      if (flipResp && ['fold', 'muck'].includes(playerTurnValue.current)) {
        return null
      }

      if (roundResp && ['fold', 'allin'].includes(playerTurnValue.current)) {
        return null
      }

      if (playerTurnValue.current !== 'waitingForBlinds') {
        playerStatus?.showPlayerTurn(null)
      }

      return true
    })

  }

  const setPlayerSeatEmpty = (showEmpty: boolean, reservedSeatsIds?: any) => {
    if (reservedSeatsIds?.length) {
      reservedSeatsIds.forEach((seatId) => {
        blocks.player?.current?.getByIndex(seatId)?.getSeat().setType(CURRENT_SEAT_STATE.RESERVED)
      })
    }
    blocks.player?.current?.getAll()?.forEach((player, seatId) => {
      if (!reservedSeatsIds?.includes(seatId)) {
        player.getSeat().setType(showEmpty ? CURRENT_SEAT_STATE.EMPTY : CURRENT_SEAT_STATE.NONE)
      }
    })
  }

  const setDealStatus = (seatId: number, isDealActivated: boolean): void => {
    const dealStatus: BlockDealStatusRef | null = blocks.dealsStatus?.current?.getByIndex(seatId)
    if (dealStatus) {
      dealStatus.setDealStatus(isDealActivated)
    }
  }

  const clearAllDealStatus = (): void => {
    const dealStatuses: Array<BlockDealStatusRef | null> = blocks.dealsStatus?.current?.getAll()
    if (dealStatuses?.length) {
      dealStatuses.forEach((dealStatus: BlockDealStatusRef | null) => {
        if (dealStatus) {
          dealStatus.setDealStatus(false)
        }
      })
    }
  }

  const tableInit = async (params, onCatch) => {

    playShowdownSoundRef.current = true

    // Hide all blocks
    blocks.showHideBlocks(false, false)

    const gameState = table?.c?.gameState

    const theme: CurrentTheme = table.tableThemeSettings
    const sittingUserIds: number[] = []

    // Formatting users balances
    const seats = params.userSeats.map(user => {
      sittingUserIds.push(user.userId)
      const stake = PokerGameUtils.getFormattedGameBalance(user.stake, gameState?.gameBigBlind, table?.isStackBB)
      return { ...user, stake }
    })

    setPlayerSeatEmpty(params.userSeated || gameState?.isTourney || gameState?.isZoomGame)

    // Setting player rotation accordingly to the current position of user in 'dealer chat' for zoom
    if (params.isDummyTable) {

      const user = seats.find(seat => seat.seatId === params.userSeatId)

      blocks.showPlaceholder({
        username: user.username,
        stake: user.stake,
        avatarId: user.avatarId,
        activeAvatar: user.activeAvatar,
        avatarExternalImage: user.avatarExternalImage
      } as IBlockPlaceholderData)

      return
    }

    if (params.isZoomGame) {
      // Case - disconnection when user is in sitOut
      // hiding Table Closed message for Flash if getting table-init for that table
      modals.gameMessage?.current?.hide()
    }

    // const currentUserData = seats.find(user => user.seatId === params.userSeatId)
    currentUserSeatedRef.current = params.userSeated

    potsRef.current = [...params.gamePots, ...params.gamePotsRit, ...(params.gamePotsRit2 || []), ...(params.gamePotsDoubleBoard || [])]
    chipsRef.current = [...params.gameChips]

    // Formatting pots amount
    const pots = getPots(params.gamePots || [], params.gamePotsRit || [], params.gamePotsRit2 || [], params.gamePotsDoubleBoard || [], gameState?.gameBigBlind || 1, table?.isStackBB || false)

    // Formatting chips amount
    const userChips = params.gameChips.map(user => {
      const amount = PokerGameUtils.getFormattedGameBalance(user.amount, gameState?.gameBigBlind, table?.isStackBB)
      return { ...user, amount }
    })

    // Formatting total pot amount
    const totalPotAmount = PokerGameUtils.getFormattedGameBalance(params.gameTotalPotAmount, gameState?.gameBigBlind, table?.isStackBB)
    const splashPotAmount = PokerGameUtils.getFormattedGameBalance(params.gameSplashPotAmount, gameState?.gameBigBlind, table?.isStackBB)
    const totalPotAmountRounded = PokerGameUtils.getFormattedGameBalance(params.gameTotalPotAmount, gameState?.gameBigBlind, table?.isStackBB, true)
    const hideTotalPot = params.gameTotalPotAmount === 0

    // if (params.isZoomGame && params.userSeated) await blocks.player?.current?.showPlaceholder(currentUserData)

    shiftSeats(params.userSeatId, false)

    if (gameState?.isTourney) {
      blocks.player?.current?.getAll()?.forEach((player) => {
        player.getBountyChip()?.hide()
      })
    }

    blocks.player?.current?.getAll()?.forEach((player, seatId) => {
      const user = seats.find(seat => seat.seatId === seatId)
      if (user) {
        if (player) {
          player.setUsername(user.username)
          player.setBalance(user.stake)
          player.setAvatar(user.avatarId, user.activeAvatar, user.avatarExternalImage)
          player.setVisibility(true)
          PokerModalUserInfoUtils.getPlayerNotes(sittingUserIds)
          setDealStatus(user.seatId, user.isDealActivated)
          statusUpdate(user.seatId, user.state, user.isSitOut)
        } else {
          setDealStatus(user.seatId, false)
          Logger.log(`USE_GAME_EVENTS_TABLE_INIT - Player not found at ${seatId}`)
        }
      } else {
        setDealStatus(seatId, false)
        player.setVisibility(false)
      }
    })

    if (params.isZoomGame && seats.length > 1) {

      table.c.setSeatAnimShown(true)

    }

    table.c.previousUserSeatId = params.userSeatId

    const openCards = params.openCards
    const userSeats = seats
      .filter((seat: any) => seat.cards.length > 0 && (params.userSeatId === seat.seatId || seat.state !== 'fold'))
      .map((seat: any) => ({ seatId: seat.seatId, cards: seat.cards }))

      ; (async () => {
      try {
        await blocks.dealCards?.current?.dealCards(false, params.userSeatId ?? -1, theme.frontCardType, theme.backCardType, userSeats)
        await blocks.dealCards?.current?.openCards(theme.frontCardType, theme.backCardType, true, false, false, userSeats, params.userSeatId)
        store.AppStaticConfigStore?.highlightCardsConfig?.enabledGameIds?.includes(table.gameId) && await blocks.dealCards?.current?.highlightCards([...(gameState?.userBestHand || []), ...(gameState?.userBestHandDoubleBoard || [])])
      } catch (err) {
        onCatch(err)
      }
    })()

    if (params.playerInfoResponseData && !params.playerInfoResponseData?.playerCards) {
      const message = {
        id: GAME_MESSAGES.HOLE_CARDS_REVEAL_INFO,
        message: 'Hole cards will be revealed on your turn',
        time: 0,
        runId: null
      }
      table.c?.fireAnimationEvent('table-interactive-message-show', message)
    } else {
      table.c?.fireAnimationEvent('table-interactive-message-hide', {})
    }

    const isCurrentUserFolded = seats.find(user => params.userSeatId === user.seatId && user.state === 'fold')
    if (isCurrentUserFolded) {
      blocks.dealCards?.current?.dimCards(params.userSeatId, false)
    }

    sharedComponents.tableTabs?.current?.updateTotalPotAmount(table.tableIndex, totalPotAmountRounded, hideTotalPot || !gameState?.userSeated)
    const splashTabType: SPLASH_TAB_TYPE = Number(params.gameSplashPotAmount) > 0
      ? SPLASH_TAB_TYPE.DROPPED
      : SPLASH_TAB_TYPE.NONE
    sharedComponents.tableTabs?.current?.updateSplashTab(table.tableIndex, splashTabType)
    blocks.userChips?.current?.betChips(userChips)
    blocks.bankChips?.current?.updateTotalPotAmount(totalPotAmount, splashPotAmount, params.ngeGameConfig?.isCurrentHandBombPot)
    blocks.bankChips?.current?.updatePotsAmounts(pots)
    const isDoubleBoard = params.ngeGameConfig?.isDoubleBoard || (params.ngeGameConfig?.isCurrentHandBombPot && params.ngeGameConfig?.bombpotInducesDoubleBoard)
    blocks.openCards?.current?.open(false, openCards, theme.frontCardType, theme.backCardType, isDoubleBoard)

    // show festivities animations whenever table opens
    if (store.AppStateStore?.showFestivities) {
      modals.festivities.current?.show()
    }

    if (params.dealSeatId > -1) {
      blocks.dealer?.current?.getByIndex()?.show(false, params.dealSeatId)
    }

    if (!table.newGameEngine) {
      blocks.details?.current?.setData(params)
    }

    if (table?.isZoom && !params.isGameStarted) {
      // Don't show blocks yet. We expect next event as 'table-zoom-players-show' in which we will show all blocks
      ErrorHandler.addBreadcrumb(`UseGameEvents::tableInit - isGameStarted: ${params.isGameStarted}`)
    } else {
      ErrorHandler.addBreadcrumb(`UseGameEvents::tableInit - Blocks Show: ${params.isGameStarted}`)
      await blocks.showHideBlocks(true, true)
      blocks.hidePlaceholder()
    }

    if (table.isTourney && table.newGameEngine) {
      table.getUserDynamicLobbyData()
    }

  }

  const applyTableTheme = () => {
    try {
      const gameState = table?.c?.gameState
      const tableThemeSettings = store.PokerTables.pokerTableSettings.tableThemeSettings
      const isFinalGame = gameState?.isFinalGame
      const tableThemeId = gameState?.tableThemeId

      if (tableThemeSettings) {
        const { frontCardType, backCardType } = tableThemeSettings
        const { backgroundType, deskType } = table.tableThemeSettings

        if (!isFinalGame && !tableThemeId) {
          table.c.fireAnimationEvent('table-update-theme', { deskType, backgroundType })
        }

        // Updating table and deal cards front and back
        blocks.openCards?.current?.updateCards(frontCardType, backCardType)
        blocks.dealCards?.current?.updateCards(frontCardType, backCardType)
      }
    } catch (error) {
      Logger.error(`UseGameEvents::applyTableTheme - updateCards error: ${error}`, error)
    }
  }

  useEffect(() => {
    applyTableTheme()
    onSnapshot(store.PokerTables.pokerTableSettings.tableThemeSettings, applyTableTheme)

    const disposer1 = autorun(() => {

      ((_) => {
        if (!table.isTableExiting && table.isAlive) {
          try {
            const gameState = table?.c?.gameState
            const usersBalance = gameState?.userSeats?.map(user => {
              const balance = PokerGameUtils.getFormattedGameBalance(user.stake, gameState?.gameBigBlind, table?.isStackBB)
              return { seatId: user.seatId, balance }
            })

            if (blocks.bankChips?.current && blocks.userChips?.current) {

              const userChips = chipsRef?.current?.map(user => {
                const amount = PokerGameUtils.getFormattedGameBalance(user.amount, gameState?.gameBigBlind, table?.isStackBB)
                return { ...user, amount }
              })

              const pots = getPots([...potsRef.current], [], [], [], gameState?.gameBigBlind || 1, table?.isStackBB || false)
              const totalPotAmount = PokerGameUtils.getFormattedGameBalance(gameState?.gameTotalPotAmount, gameState?.gameBigBlind, table?.isStackBB)
              const splashPotAmount = PokerGameUtils.getFormattedGameBalance(gameState?.gameSplashPotAmount, gameState?.gameBigBlind, table?.isStackBB)
              const totalPotAmountRounded = PokerGameUtils.getFormattedGameBalance(gameState?.gameTotalPotAmount, gameState?.gameBigBlind, table?.isStackBB, true)
              const hideTotalPot = gameState?.gameTotalPotAmount === 0
              sharedComponents.tableTabs?.current?.updateTotalPotAmount(table.tableIndex, totalPotAmountRounded, hideTotalPot || !gameState?.userSeated)
              const splashTabType: SPLASH_TAB_TYPE = Number(gameState?.gameSplashPotAmount) > 0
                ? SPLASH_TAB_TYPE.DROPPED
                : SPLASH_TAB_TYPE.NONE
              sharedComponents.tableTabs?.current?.updateSplashTab(table.tableIndex, splashTabType)
              blocks.userChips?.current?.betChips(userChips)

              blocks.bankChips?.current?.updateTotalPotAmount(totalPotAmount, splashPotAmount, gameState?.ngeGameConfig?.isCurrentHandBombPot)
              !gameState?.isHandFinished && blocks.bankChips?.current?.updatePotsAmounts(pots)
            }

            if (modals.raiseAction?.current && !modals.raiseAction?.current?.isRaiseActionVisible() && !table.isTableAllInFold) {
              modals.playerAction?.current?.updateCallAmountText()
              modals.raiseAction?.current?.updateStack()
            }

            if (modals.advanceAction?.current) {
              modals.advanceAction?.current?.updateCallAmountText()
            }

            //  blocks.player?.current?.balance(usersBalance)
            usersBalance?.forEach(({ seatId, balance }) => {
              blocks.player?.current?.getByIndex(seatId)?.setBalance(balance)
            })
          } catch (error) {
            Logger.error(`UseGameEvents::disposer2 - betChips,  error: ${error}`, error)
          }
        }
      })(`${table.isStackBB} ${table.c?.gameState?.gameBigBlind}`)
    })

    const disposer2 = autorun(() => {

      ((_) => {
        const gameState = table?.c?.gameState
        if (gameState) {
          const currentUser = gameState?.userSeats.find(user => user.seatId === gameState?.userSeatId)
          if (currentUser?.cards && currentUser?.cards?.length > 0 && !currentUser?.cards?.every((card: CardType) => card === 'CB')) {
            sharedComponents.tableTabs?.current?.showTabCards(table.tableIndex, currentUser.cards)
          } else {
            sharedComponents.tableTabs?.current?.hideTabCards(table.tableIndex)
          }
          if ((gameState?.turnSeatId || gameState?.turnSeatId === 0) && (gameState?.turnSeatId === gameState?.userSeatId)) {

          } else {
            sharedComponents.tableTabs?.current?.hideTabTimer(table.tableIndex)
          }
        }
      })(`${table.tableIndex}`)
    })

    return () => {
      disposer1()
      disposer2()
    }

  }, [])

  let flipCardResp: any[] = []

  const handleMain = useCallback(async (event: string, params: any) => {
    const roomId = table.roomId

    ReanimatedUtils.garbageCollection(false)

    if (!table.isAlive) return

    const onCatch = (err) => {
      Logger.log(`Error in use game events roomId: ${roomId} Event -${event} Params - ${params}  Error - ${err}`)
    }

    try {
      const gameState: GameState = table?.c?.gameState

      const theme: CurrentTheme = table.tableThemeSettings

      const { showTourneyStatsOnBreak = false } = store.AppStaticConfigStore.tournamentConfig || {}

      const shouldAnimate: boolean = table.isActive

      let syncTable = false
      const prvHandId = params.gameHandId

      // const time = params.timestamp ? Date.now() - params.timestamp : null
      // QUEUED EVENTS FROM THE MODEL:
      ErrorHandler.addBreadcrumb(`UseGameEvents::handleMain - paramsGameHandId: ${params?.gameHandId}, gameStateGameHandId: ${gameState?.gameHandId}, lastGameResetHandId: ${gameState?.lastGameResetHandId}`)
      // Below check is to always sync the game state on basis of handIds from BE, probably remove this once all related bugs gets fixed.
      if (params?.gameHandId) {
        if (gameState?.gameHandId) {
          if (gameState?.gameHandId !== params.gameHandId) {
            if (gameState?.lastGameResetHandId !== gameState?.gameHandId) { // Checking if last table-reset is called or not
              ErrorHandler.addBreadcrumb(`UseGameEvents::handleMain - REINITIALIZING, ${params?.gameHandId}, event ${event}`)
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
      } else if (['table-reset', 'table-connect', 'table-closed'].includes(event) || syncTable) {

        let shouldAnimateOnReset = shouldAnimate
        flipCardResp = []
        playShowdownSoundRef.current = true

        if (event === 'table-connect' || syncTable) {
          shouldAnimateOnReset = false
          modals.dealAction?.current?.hide()
          modals.deal?.current?.hide()
          modals.dealActionNew?.current?.hide()
          modals.dealNew?.current?.hide(true)
          modals.dealMessageNew?.current?.hide()
          clearAllDealStatus()
        }

        potsRef.current = []
        chipsRef.current = []

        blocks.player?.current?.getAll()?.forEach((player) => {
          const status = player.getStatus()
          status.resetBadge()
          status.resetPlayerTurn()
          status.resetBlackout()
          player.handStrength([])
          player.resetSplashWinner()
          if (table?.isZoom) {
            status.resetNote()
          }
        })

        blocks.openCards?.current?.reset()
        blocks.rabbitCards?.current?.reset()
        if (store.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled) {
          modals.ritBadge?.current?.hide()
        } else {
          blocks.rit?.current?.reset()
        }
        modals.rabbit?.current?.hide()
        modals.straddle?.current.hide()
        modals.gameMessage?.current.hide()
        blocks.userChips?.current?.reset()
        blocks.bankChips?.current?.reset()
        blocks.dealCards?.current?.reset()
        blocks.timing?.current?.hide()
        sharedComponents.tableTabs?.current?.updateTotalPotAmount(table.tableIndex, '0', true)
        sharedComponents.tableTabs?.current?.updateSplashTab(table.tableIndex, SPLASH_TAB_TYPE.NONE)
        blocks.splashThePot?.current?.reset()
        modals.bombPot.current?.reset()
        if (!syncTable) {
          const updateTableConfig: INGEGameConfig = {
            isCurrentHandBombPot: false
          }
          gameState.updateGameState('table-update-config', updateTableConfig)
        }
        // reset table theme in case of splash only
        if (gameState.gameSplashPotAmount) {
          const { deskType, backgroundType } = table.tableThemeSettings
          table.c.fireAnimationEvent('table-update-theme', { deskType, backgroundType })
        }

        Promise.all([
          // Promise.all(blocks.winner?.current?.getAll((winner) => winner.reset(shouldAnimateOnReset)) || []),
          Promise.all(blocks.winner?.current?.getAll()?.map(async (winner) => {
            await winner.reset(shouldAnimateOnReset)
          }) || [])
        ])?.catch(onCatch)

        ReanimatedUtils.garbageCollection(true)

        if (!gameState?.isZoomGame) {
          blocks.timeExtra?.current?.hideExtraTimeClock()
        }

        blocks.timeExtra?.current?.hidePreflopTimer()
        blocks.timeExtra?.current?.setFlopState(FLOP_STATE.PRE_FLOP)

        modals.handStrength.current?.reset()
        modals.hideAllActions()

        if (prvHandId && event === 'table-reset') {
          modals.interactiveActionButton.current?.hide()
          modals.interactiveMessage.current?.hide()
          gameState?.setState({ lastGameResetHandId: prvHandId, openCards: [] })
        }
        if (syncTable) table.initialize() // Sending initRequest again here, because we missed last 'table-reset' event

        if (event === 'table-closed') {

          gameState?.setState({ userInGame: false, userSeated: false })

          setPlayerSeatEmpty(true)

          points.seats.forEach((_, seatId) => {
            const player = blocks.player?.current?.getByIndex(seatId)
            if (!player) {
              return
            }
            player.setVisibility(false)
            setDealStatus(seatId, false)
          })

          table?.setTableClosed(true)
          blocks.hidePlaceholder()
          modals.tourneyMessage?.current?.hide(true)
          modals.winnerPopup?.current?.hide()
          modals.winnerPopupNew?.current?.hide()
          modals.gameMessage?.current?.show({ id: TOURNEY_MESSAGES.TABLE_CLOSED, message: translate('tableTourneyMessages.tableClosed'), showLoader: false })
          sharedComponents.tableTabs?.current?.hideTabCards(table.tableIndex)
          sharedComponents.tableTabs?.current?.hideTabTimer(table.tableIndex)
          modals.handStrength.current?.hide()
          modals.reJoin?.current?.hide()
          store.BuyinModalStore.setBuyInModalData(null)
          modals.findingOpponents?.current?.hide()
          blocks.timeExtra?.current?.hideExtraTimeClock()
          blocks.timeExtra?.current?.hidePreflopTimer()
          blocks.dealer?.current?.getByIndex()?.hide(false)?.catch(onCatch)
        }

      } else if (event === 'table-stopped') {
        gameState?.setState({ userInGame: false, userSeated: false })
        setPlayerSeatEmpty(true)
        points.seats.forEach((_, seatId) => {
          const player = blocks.player?.current?.getByIndex(seatId)
          if (!player) {
            return
          }
          player.setVisibility(false)
          setDealStatus(seatId, false)
        })
        blocks.hidePlaceholder()
        modals.winnerPopup?.current?.hide()
        modals.winnerPopupNew?.current?.hide()
        modals.tourneyBreak?.current?.hide()
        modals.tourneyBreakNew?.current?.hide()
        modals.dealAction?.current?.hide()
        modals.deal?.current?.hide()
        modals.dealActionNew?.current?.hide()
        modals.dealNew?.current?.hide(true)
        modals.dealMessageNew?.current?.hide()
        clearAllDealStatus()
        sharedComponents.tableTabs?.current?.hideTabCards(table.tableIndex)
        sharedComponents.tableTabs?.current?.hideTabTimer(table.tableIndex)
        modals.handStrength.current?.hide()
        modals.reJoin?.current?.hide()
        store.BuyinModalStore.setBuyInModalData(null)
        blocks.timeExtra?.current?.hideExtraTimeClock()
        blocks.timeExtra?.current?.hidePreflopTimer()
        blocks.dealer?.current?.getByIndex()?.hide(false)?.catch(onCatch)
      } else if (event === 'table-spinner-timing-show') {
        if (params.spinnerInfo.timerTime === 0) return

        const selfTimer = params.spinnerInfo.turnSeatId === gameState?.userSeatId

        if (selfTimer) {
          vibrate(true)
          play('playerTurn', false, true)
        }

        try {
          // To not flip user in case of reconnection
          if (!params.isExtraTimer && params.spinnerInfo?.flipUser) {
            blocks.player?.current?.getByIndex(params.spinnerInfo.turnSeatId)?.flip()
          }

          const seatId = params.spinnerInfo.turnSeatId
          const timerTime = params.spinnerInfo.timerTime * 1000

          if (selfTimer && params.spinnerInfo.preflopExtraTime && gameState.flopState === FLOP_STATE.PRE_FLOP)
            blocks.timeExtra?.current?.setPreflopTimer(params.spinnerInfo.preflopExtraTime)

          const selfTimerCallback = (currentTime: number): void => {
            if (currentTime === 5) {
              play('timeEnding', true)
            }
            sharedComponents?.tableTabs?.current?.setTabTimer(table.tableIndex, currentTime)
            if (params.isExtraTimer) {
              blocks.timeExtra?.current?.hidePreflopTimer()
              const extraTime = params.spinnerInfo.availableExtraTime - params.spinnerInfo.timerTime + currentTime
              blocks.timeExtra?.current?.tick(extraTime, currentTime, shouldAnimate)
            }
          }

          const callback = selfTimer ? selfTimerCallback : undefined

          if (gameState.flopState !== FLOP_STATE.PRE_FLOP) {
            blocks.timeExtra?.current?.hidePreflopTimer()
          }

          const isPreflopExtraTimer = gameState.flopState === FLOP_STATE.PRE_FLOP && params.spinnerInfo.timerName === 'extraTime' && params.spinnerInfo.timerTime
          blocks.timing?.current?.show(seatId, timerTime, callback, isPreflopExtraTimer)
        } catch (err) {
          onCatch(err)
        }

      } else if (event === 'table-spinner-timing-hide') {
        blocks.timing?.current?.hide()
      } else if (event === 'table-spinner-timing-stop') {
        const timing = points.timings.find(point => point.seatId === params.seatId)
        if (timing) {
          blocks.timing?.current?.hide()
        }
      } else if (event === 'table-dealer-show') {
        blocks.dealer?.current?.getByIndex()?.show(shouldAnimate, params.dealSeatId)?.catch(onCatch)
      } else if (event === 'table-dealer-hide') {
        blocks.dealer?.current?.getByIndex()?.hide(shouldAnimate)?.catch(onCatch)
      } else if (event === 'table-player-show') {
        if (params.userSeated) {
          currentUserSeatedRef.current = true
        }

        const stake = PokerGameUtils.getFormattedGameBalance(params.joinSeat.stake, gameState?.gameBigBlind, table?.isStackBB)
        const joinSeat = { ...params.joinSeat, stake }

        if (currentUserSeatedRef.current || gameState?.isTourney || gameState?.isZoomGame) {
          setPlayerSeatEmpty(true)
        }

        const player = blocks.player?.current?.getByIndex(joinSeat.seatId)
        if (!player) return
        player.setUsername(joinSeat.username)
        player.setBalance(joinSeat.stake)
        player.setAvatar(joinSeat.avatarId, joinSeat.activeAvatar, joinSeat.avatarExternalImage)
        player.setVisibility(true)
        PokerModalUserInfoUtils.getPlayerNotes([joinSeat.userId])
        statusUpdate(joinSeat.seatId, joinSeat.state, joinSeat.isSitOut)

      } else if (event === 'table-hide-rebuy-status') {
        const player: BlockPlayerRef | null = blocks.player?.current?.getByIndex(params.seatId)
        if (player) {
          const playerStatus: StatusLabelsRef | null = player.getStatus()
          playerStatus?.hideRebuyStatus()
        }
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
        statusUpdate(params.seatId, status, params.isSitOut)
      } else if (event === 'table-player-hide') {

        if (params.seatId === -1) return

        if (params.userWasSeated) {
          // blocks.commonValues?.current?.setCurrentUserSeated(false)
          currentUserSeatedRef.current = false
        }

        if (table?.isZoom) {
          blocks.showHideBlocks(false, false)
          blocks.hidePlaceholder()
        }

        // blocks.player?.current?.hide(time, params.seatId)
        setPlayerSeatEmpty(currentUserSeatedRef.current || gameState?.isTourney || gameState?.isZoomGame)

        const player = blocks.player?.current?.getByIndex(params.seatId)
        if (!player) return
        const winnerIndex = points.winners.findIndex((point) => point.seatId === params.seatId)
        player.getStatus().hide()
        const { showEliminationAnimation = false } = params || {}
        player.setVisibility(false, showEliminationAnimation && showPlayerEliminationAnimation)
        setDealStatus(params.seatId, false)
        player.handStrength([])
        Promise.all([
          winnerIndex !== -1 && blocks.winner?.current?.getByIndex(winnerIndex)?.hide(shouldAnimate)
        ])?.catch(onCatch)
        // hide the auto sit-out persistent modal when the user is removed from seat
        modals?.commonMessage?.current?.hide(true)
      } else if (event === 'table-player-init') {
        const seats = params.seats.map(user => {
          const stake = PokerGameUtils.getFormattedGameBalance(user.stake, gameState?.gameBigBlind, table?.isStackBB)
          return { ...user, stake }
        })

        const emptySeat = currentUserSeatedRef.current || gameState?.isTourney || gameState?.isZoomGame

        if (params.reservedSeatsIds?.length) {
          setPlayerSeatEmpty(emptySeat, params.reservedSeatsIds)
        } else {
          setPlayerSeatEmpty(emptySeat)
        }

        seats.forEach((user) => {
          const player = blocks.player?.current?.getByIndex(user.seatId)
          if (!player) {
            return
          }
          player.setVisibility(true)
          statusUpdate(user.seatId, user.state, user.isSitOut)
          player.setUsername(user.username)
          player.setBalance(user.stake)
          player.setAvatar(user.avatarId, user.activeAvatar, user.avatarExternalImage)
        })

      } else if (event === 'table-player-init-clear') {
        shiftSeats(params.userSeatId, true)

        const seats = params.seats.map(user => {
          const stake = PokerGameUtils.getFormattedGameBalance(user.stake, gameState?.gameBigBlind, table?.isStackBB)
          return { ...user, stake }
        })

        setPlayerSeatEmpty(currentUserSeatedRef.current || gameState?.isTourney || gameState?.isZoomGame)

        points.seats.forEach((_, seatId) => {
          if (!seats.find(user => user.seatId === seatId)) {
            const player = blocks.player?.current?.getByIndex(seatId)
            if (!player) {
              return
            }
            player.setVisibility(false)
          }
        })

        seats.forEach((user) => {
          const player = blocks.player?.current?.getByIndex(user.seatId)
          if (!player) {
            return
          }
          player.setUsername(user.username)
          player.setBalance(user.stake)
          player.setAvatar(user.avatarId, user.activeAvatar, user.avatarExternalImage)
          player.setVisibility(true)
          statusUpdate(user.seatId, user.state, user.isSitOut)
          player.handStrength([])
          updateBorder(user.seatId, user.userId)
        })

      } else if (event === 'table-player-update') {
        const seats = params.seats.map(user => {
          const stake = PokerGameUtils.getFormattedGameBalance(user.stake, gameState?.gameBigBlind, table?.isStackBB)
          return { ...user, stake }
        })

        // blocks.player?.current?.update(time, seats)
        seats.forEach((user) => {
          const player = blocks.player?.current?.getByIndex(user.seatId)
          if (!player) {
            return
          }
          player.setBalance(user.stake)
          if (['muck', 'sitOut', 'disconnectedNotPlaying'].includes(user.state) || user.isSitOut) {
            statusUpdate(user.seatId, user.state, user.isSitOut)
          }

          setDealStatus(user.seatId, user.isDealActivated)
        })
      } else if (event === 'table-zoom-players-show') {
        const seats = params.seats.map(user => {
          const stake = PokerGameUtils.getFormattedGameBalance(user.stake, gameState?.gameBigBlind, table?.isStackBB)
          return { ...user, stake }
        })

        // const currentUserData = seats.find(user => user.seatId === params.userSeatId)
        // if (!table.isTutorial && currentUserData) { blocks.player?.current?.showPlaceholder(currentUserData) }

        shiftSeats(params.userSeatId, false)

        if (gameState?.isZoomGame) setPlayerSeatEmpty(true)

        blocks.player?.current?.getAll()?.forEach((player, seatId) => {
          const user = seats.find(seat => seat.seatId === seatId)
          if (user) {
            player.setUsername(user.username)
            player.setBalance(user.stake)
            player.setAvatar(user.avatarId, user.activeAvatar, user.avatarExternalImage)
            player.setVisibility(true)
            PokerModalUserInfoUtils.getPlayerNotes([user.userId])
            statusUpdate(user.seatId, user.state, user.isSitOut)
          } else {
            player.setVisibility(false)
          }

        })

        await blocks.showHideBlocks(true, true)
        blocks.hidePlaceholder()
      } else if (event === 'table-zoom-players-hide') {
        const selfUser = gameState?.userSeats?.find(seat => seat.userId === store.AuthStore.userId)
        if (selfUser) {
          blocks.showPlaceholder({
            stake: selfUser.stake,
            username: selfUser.username,
            avatarId: selfUser.avatarId,
            activeAvatar: selfUser.activeAvatar,
            avatarExternalImage: selfUser.avatarExternalImage
          } as IBlockPlaceholderData)
        }
        await blocks.showHideBlocks(false, true)
        if (params.userWasSeated) {
          currentUserSeatedRef.current = false
        }

      } else if (event === 'table-player-balance') {

        const userChips = params.betChipsInfo.map(user => {
          const balance = PokerGameUtils.getFormattedGameBalance(user.balance, gameState?.gameBigBlind, table?.isStackBB)
          return { ...user, balance }
        })

        userChips.forEach(({ seatId, balance }) => {
          blocks.player?.current?.getByIndex(seatId)?.setBalance(balance)
        })
      } else if (event === 'table-player-clean') {
        statusClean(true, false)
      } else if (event === 'table-update-flop-state') {
        if (params?.flopState) {
          blocks.timeExtra?.current?.setFlopState(params.flopState)
        }
      } else if (event === 'table-player-extra-timer-show') {
        if (!table.isTutorial) {
          blocks.timeExtra?.current?.showExtraTimeClock(params.availableExtraTime)
          if (params.preflopExtraTime) {
            blocks.timeExtra?.current?.setPreflopTimer(params.preflopExtraTime)
          } else {
            blocks.timeExtra?.current?.hidePreflopTimer()
          }
        }
      } else if (event === 'table-preflop-extra-timer-show') {
        if (store.AppStaticConfigStore.gameTableConfig.preflopExtraTimerEnabled) {
          blocks.timeExtra?.current?.showPreflopTimer(params.preflopExtraTimeEnabled)
        }
      } else if (event === 'table-preflop-extra-timer-hide') {
        blocks.timeExtra?.current?.hidePreflopTimer()
      } else if (event === 'table-player-extra-timer-hide') {
        blocks.timeExtra?.current?.hideExtraTimeClock()
      } else if (event === 'table-player-update-balance') {
        const userChips = params.betChipsInfo.map(betChipUser => {
          const userCurrentBalance = gameState?.userSeats.find(user => user.seatId === betChipUser.seatId)?.stake || 0
          const balance = PokerGameUtils.getFormattedGameBalance(betChipUser.balance + userCurrentBalance, gameState?.gameBigBlind, table?.isStackBB)
          return { ...betChipUser, balance }
        })

        userChips.forEach(({ seatId, balance }) => {
          blocks.player?.current?.getByIndex(seatId)?.setBalance(balance)
        })
      } else if (event === 'table-move-chips-bet-chips') {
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
          const amount = PokerGameUtils.getFormattedGameBalance(user.amount, gameState?.gameBigBlind, table?.isStackBB)
          return { ...user, amount }
        })

        if (!params.isAnte) {
          play('betChips', true)
        }
        blocks.userChips?.current?.betChips(userChips)
      } else if (event === 'table-move-chips-win-chips') {
        try {
          const { isSplashV2Enabled } = store.AppStaticConfigStore?.splashThePotV2Config || {}
          const winnerSeatIds: number[] = params?.winnerInfo?.map(chip => Number(chip.seatId)) || []
          const splashWinnerSeatIds: number[] = isSplashV2Enabled
            ? params?.winnerInfo
              ?.filter((winner: { isSplashPotWinner: boolean }) => winner.isSplashPotWinner)
              ?.map((chip: { seatId: number }) => Number(chip.seatId)) || []
            : []
          const isSelfWinner = winnerSeatIds.includes(Number(gameState?.userSeatId))
          const soundName: SoundType = isSelfWinner
            ? gameState?.isAllInFold ? 'winnerAof' : 'chipDistribution'
            : 'chipDistributionOpponent'
          blocks.bankChips?.current?.winChips(shouldAnimate, winnerSeatIds, play, soundName, splashWinnerSeatIds)
        } catch (err) {
          onCatch(err)
        }
      } else if (event === 'table-move-chips-collect-chips') {
        blocks.userChips?.current?.collectChips()
        chipsRef.current = []
      } else if (event === 'table-move-chips-return-chips') {
        const { returnChipsSeatId } = params
        if (returnChipsSeatId >= 0) {
          blocks.userChips?.current?.returnChips(returnChipsSeatId, shouldAnimate)
        }
      } else if (event === 'table-move-chips-update-pot-amounts') {
        if ((params as GamePots).roundName === RoundName.Ante) {
          const collectChipsSeatIds: number[] = chipsRef.current.map((chipRef) => Number(chipRef.seatId))
          if (collectChipsSeatIds?.length) {
            await blocks.bankChips?.current?.collectAnteChips(collectChipsSeatIds, shouldAnimate)
          }
        }
        potsRef.current = [...(params?.gamePots) || [], ...(params?.gamePotsRit || []), ...(params?.gamePotsRit2 || []), ...(params?.gamePotsDoubleBoard || [])]
        const pots = getPots(params?.gamePots || [], params?.gamePotsRit || [], params?.gamePotsRit2 || [], params?.gamePotsDoubleBoard || [], gameState?.gameBigBlind || 1, table?.isStackBB || false)
        blocks.bankChips?.current?.updatePotsAmounts(pots)
      } else if (event === 'table-move-chips-update-total-pot-amount') {
        const totalPotAmount = PokerGameUtils.getFormattedGameBalance(params.gameTotalPotAmount, gameState?.gameBigBlind, table?.isStackBB)
        const splashPotAmount = PokerGameUtils.getFormattedGameBalance(params.gameSplashPotAmount, gameState?.gameBigBlind, table?.isStackBB)
        const totalPotAmountRounded = PokerGameUtils.getFormattedGameBalance(params.gameTotalPotAmount, gameState?.gameBigBlind, table?.isStackBB, true) as string
        const hideTotalPot = params.gameTotalPotAmount === 0
        blocks.bankChips?.current?.updateTotalPotAmount(totalPotAmount, splashPotAmount, params.isBombpot)
        sharedComponents.tableTabs?.current?.updateTotalPotAmount(table.tableIndex, totalPotAmountRounded, hideTotalPot || !gameState?.userSeated)
        const splashTabType: SPLASH_TAB_TYPE = Number(params.gameSplashPotAmount) > 0
          ? SPLASH_TAB_TYPE.DROPPED
          : SPLASH_TAB_TYPE.NONE
        sharedComponents.tableTabs?.current?.updateSplashTab(table.tableIndex, splashTabType)
      } else if (event === 'table-chat-bubble-show' && !store.PokerTables.isChatBubbleHidden && !store.PokerTables.isChatMuteAll) {
        // For Voice
        const message = params.chatMessage.path ? `Voice Message ${params.chatMessage.voiceDuration}s` : params.chatMessage.message
        blocks.chatBubble?.current?.getByIndex(params.chatMessage.seatId)?.show(shouldAnimate, message)
      } else if (event === 'table-emoji-show') {
        const isSelf = params.emojiSeatId === gameState?.userSeatId
        const isAllowed = isSelf || (!store.PokerTables.isChatMuteAll && !(params.emojiSeatId === -1 && store.PokerTables.isSpectatorChatMuted))

        if (shouldAnimate && params.showOnAllPlayers && gameState?.isTourney) {
          gameState?.userSeats?.forEach(user => blocks.emoji?.current?.getByIndex(user.seatId)?.showEmoji(Number(params.emojiId), isSelf))
        } else {
          if (isAllowed) {
            const userSeat = gameState?.userSeats?.find((user) => user.seatId === params.emojiSeatId)
            if (userSeat) {
              const result = {
                username: userSeat.username,
                avatarId: userSeat.avatarId,
                activeAvatar: userSeat.activeAvatar,
                avatarExternalImage: userSeat.avatarExternalImage,
                seatId: userSeat.seatId,
                userId: userSeat.userId,
                message: params.emojiId,
                messageType: MESSAGE_TYPE.EMOJI,
                replyUsername: null,
                replyMessage: null,
                path: null,
                replyMessageType: null,
                voiceDuration: null,
                timestamp: Date.now()
              }
              gameState?.setState({ chatMessages: [result, ...(gameState.chatMessages || [])].slice(0, 20) })
              sharedComponents.chat?.current?.addMessage?.()
            }

            if (shouldAnimate) {
              // To reset the emoji throw by other player
              blocks.emoji?.current?.getAll()?.forEach(user => {
                if (user?.throwableFromSeatId === params?.emojiSeatId) {
                  user?.reset()
                }
              })
              blocks.emoji?.current?.getByIndex(params.emojiSeatId)?.showEmoji(Number(params.emojiId), isSelf)
            }
          }
        }
      } else if (event === 'table-winner-popup-show') {
        const { userWinType, winningInBB, noOfWinners, winnerInfo, winInfo } = params
        const { handDetails, winningBestHandRank, showWinnerPopups, minimumWinningsInBB } = store.AppStaticConfigStore.gameTableConfig
        const { isSplashV2Enabled } = store.AppStaticConfigStore.splashThePotV2Config || {}

        const minWinInBBByGameId = minimumWinningsInBB ? Number(minimumWinningsInBB[table?.gameId || GAME_ID.HOLD_EM] || 150) : 150
        const winningBestHandRankByGameId = winningBestHandRank ? Number(winningBestHandRank[table?.gameId || GAME_ID.HOLD_EM] || 4) : 4

        const response: WinnerDataInterface = {
          handStrength: userWinType?.winType || '',
          message: '',
          handId: gameState.gameHandId,
          potAmount: gameState.gameTotalPotAmount,
          smallBlind: gameState.gameSmallBlind,
          bigBlind: gameState.gameBigBlind,
          gameId: gameState.gameId,
          minWinInBBByGameId,
          winnerInfo,
          winInfo,
          winnerPopupType: WinnerPopupType.NONE
        }

        if (showWinnerPopups && !gameState?.isTourney) {
          if (winInfo.isMegaSplash) {
            response.winnerPopupType = WinnerPopupType.MEGA_SPLASH
            if (isSplashV2Enabled) {
              modals.winnerPopupNew?.current?.show(response)
            } else {
              modals.winnerPopup?.current?.show(response)
            }
            return
          }

          if (!table.isTableAllInFold && !table.isPracticeTable && noOfWinners === 1 && minWinInBBByGameId && winningInBB >= minWinInBBByGameId) {
            response.winnerPopupType = WinnerPopupType.BIG_POT
            modals.winnerPopupNew?.current?.show(response)
            return
          }

          if (response.handStrength) {
            let formattedHandStrength = response.handStrength?.replaceAll(' ', '_').toLowerCase()

            // Show the best hand strength out of the two in RIT format
            if (userWinType?.winTypeRIT) {
              const formattedHandStrengthRIT = userWinType?.winTypeRIT?.replaceAll(' ', '_').toLowerCase()

              if (formattedHandStrength && formattedHandStrengthRIT && handDetails[formattedHandStrengthRIT]?.rank <= handDetails[formattedHandStrength]?.rank) {
                formattedHandStrength = formattedHandStrengthRIT
                response.handStrength = userWinType?.winTypeRIT
              }

              // Show the best hand strength out of the three in RIT+1 format
              if (userWinType?.winTypeRIT2) {
                const formattedHandStrengthRIT2 = userWinType?.winTypeRIT2?.replaceAll(' ', '_').toLowerCase()

                if (formattedHandStrength && formattedHandStrengthRIT2 && handDetails[formattedHandStrengthRIT2]?.rank <= handDetails[formattedHandStrength]?.rank) {
                  formattedHandStrength = formattedHandStrengthRIT2
                  response.handStrength = userWinType?.winTypeRIT2
                }
              }
            }

            if (formattedHandStrength && handDetails[formattedHandStrength]?.rank <= winningBestHandRankByGameId) {
              response.message = handDetails[formattedHandStrength]?.message
              response.winnerPopupType = WinnerPopupType.BIG_HAND_STRENGTH
              modals.winnerPopupNew?.current?.show(response)
            }
          }
        }
      } else if (event === 'table-winner-popup-hide') {
        modals.winnerPopup?.current?.hide()
        modals.winnerPopupNew?.current?.hide()
      } else if (event === 'table-tournament-winner-popup-show') {
        const { winnerPopupType, rank, prize, bounty = 0, participants, isChildTournament, ticketTournamentName, ticketTournamentStartTime, tournamentId, serverId, serverUrl, isNGE, lobbyName, isPlayerBubbleProtected = false, ticketId, isMultiDay } = params
        const { showTournamentWinnerPopups } = store.AppStaticConfigStore.gameTableConfig

        const tournamentName = table?.newGameEngine
          ? (gameState.ngeGameConfig as INGEGameConfig).gameName
          : gameState.gameName

        const response: WinnerDataInterface = {
          gameId: gameState.gameId,
          ticketId,
          tournamentName,
          winAmount: prize,
          rank,
          bounty,
          isPlayerBubbleProtected,
          isMultiDay,
          winnerPopupType: (table?.newGameEngine && winnerPopupType === WinnerPopupType.TOURNAMENT_BUST_OUT)
            ? WinnerPopupType.TOURNAMENT_WINNER
            : winnerPopupType,
          participants: gameState.isSng ? 0 : participants,
          isChildTournament,
          tournamentType: table?.tourneyLobby?.dynamicLobbyData?.tournamentTypeId,
          ticket: ticketId
            ? {
              name: ticketTournamentName,
              date: ticketTournamentStartTime,
              tournamentId,
              serverId,
              serverUrl,
              isNGE,
              lobbyName
            }
            : undefined
        }
        if (showTournamentWinnerPopups) {
          if (table?.newGameEngine) {
            // HIDES BUBBLE AND ITM ANIMATION ON WINNER-POPUP-SHOW
            modals.itmAnimation?.current?.hide()
            modals.bubbleAnimation?.current?.hide()
            modals.winnerPopupNew?.current?.show(response)
          } else {
            modals.winnerPopup?.current?.show(response)
          }
        }
      } else if (event === 'table-winner-show') {

        const { isSplashV2Enabled } = store.AppStaticConfigStore?.splashThePotV2Config || {}

        if (params.hideSplash && !isSplashV2Enabled) {
          const winnerSeatIds: number[] = params?.winnerInfo?.filter((winner) => winner.isSplashPotWinner)?.map((winner) => Number(winner.seatId)) || []
          blocks.splashThePot?.current?.showSplashWinnerAnimation(winnerSeatIds)
        }

        table?.c?.fireAnimationEvent('table-ev-cashout-acceptance-hide', {})

        // sync with chip distribution
        // if (params.winInfo?.splashPotAmount) {
        //   const delay = DURATION_BLOCKS.BANK_CHIPS_WIN_MERGE + DURATION_BLOCKS.BANK_CHIPS_WIN_DISTRIBUTE + TimelineConstants.ThrowShow + TimelineConstants.ThrowTravel
        //   setTimeout(() => play(params.winInfo?.isMegaSplash ? 'splashMegaWinner' : 'splashNormalWinner'), 0)
        // }

        params?.winnerInfo?.forEach((winner, winnerIndex) => {

          let formattedProfit = PokerGameUtils.getFormattedGameBalance(
            winner.winnerProfit,
            gameState?.gameBigBlind,
            table?.isStackBB
          )

          formattedProfit = [0, '0', '0BB'].includes(formattedProfit) ? '' : `+${formattedProfit}`

          const player = blocks.player?.current?.getByIndex(winner.seatId)

          if (!player.getVisibility()) {
            return
          }

          blocks.winner?.current?.getByIndex(winnerIndex)?.show(
            shouldAnimate,
            winner.seatId,
            formattedProfit,
            winner.isWinTheButton,
            winner.isSplashPotWinner
          )

          if (winner.isSplashPotWinner && isSplashV2Enabled) {
            player?.showSplashWinner()
          }
        })

      } else if (event === 'table-win-type-show') {
        params.winTypeInfo.forEach((user) => {
          const player = blocks.player?.current?.getByIndex(user.seatId)
          if (!player?.getVisibility()) {
            return
          }
          player.handStrength([user.winType, user.winTypeRIT, user.winTypeRIT2, user.winTypeDoubleBoard])
        })
      } else if (event === 'table-ev-cashout-acceptance-show') {
        params.evCashoutInfo.forEach((user: { seatId: number; type: EvCashout }) => {
          const player = blocks.player?.current?.getByIndex(user.seatId) as BlockPlayerRef
          if (!player?.getVisibility()) {
            return
          }
          player.setEvCashoutType(user.type)
        })
      } else if (event === 'table-ev-cashout-acceptance-hide') {
        gameState.userSeats.forEach((user: { seatId: number }) => {
          const player = blocks.player?.current?.getByIndex(user.seatId) as BlockPlayerRef
          if (!player?.getVisibility()) {
            return
          }
          player.setEvCashoutType(EvCashout.None)
        })
      } else if (event === 'table-show-ev-chop-opted-action') {
        Object.values(params).forEach((item) => {
          if (
            typeof item !== 'object' ||
            item === null ||
            !('seatId' in item) ||
            !('optedForEVChop' in item)
          ) {
            return
          }
          const { seatId, optedForEVChop } = item
          const player = blocks.player?.current?.getByIndex(Number(seatId) - 1) as BlockPlayerRef
          if (!player?.getVisibility()) {
            return
          }

          player.setEvCashoutType(optedForEVChop ? EvCashout.Accepted : EvCashout.Rejected)
        })
      } else if (event === 'table-deal-cards-open-cards') {
        if (flipCardResp.length !== params.userCards.length) {
          flipCardResp = [...params.userCards]
          play('flipCard')
        }

        let userCards = params.userCards.map(({ seatId, cards }) => ({ seatId, cards }))

        /**
         * Fix for OGE card back showing on current user
         * related to show card data in winner info
         */

        if (!table.newGameEngine) {
          userCards = userCards.filter(({ seatId, cards }) => (!(seatId === gameState?.userSeatId && cards.includes('CB'))))
        }

        statusClean(false, true)
        const setTableTabCards = () => {
          userCards = userCards.find(({ seatId, cards }) => (!(seatId === gameState?.userSeatId && cards.includes('CB'))))
          if (userCards?.cards?.length && !userCards?.cards?.every((card: CardType) => card === 'CB')) {
            sharedComponents.tableTabs?.current?.showTabCards(table.tableIndex, userCards?.cards)
          }
        }
        blocks.dealCards?.current?.openCards(theme.frontCardType, theme.backCardType, true, params.isShowDown, shouldAnimate, userCards, gameState?.userSeatId, params.areCardsDealtAlready ? setTableTabCards : undefined)
      } else if (event === 'table-deal-cards-deal-cards') {
        // Leaderboard winning animation
        if (table.lbWinnerData && gameState?.showLbWinnerAnimation) {
          const showLbWinnerAnimation = ((table.lbWinnerData.timestamp || 0) + (store.AppStaticConfigStore.leaderboardConfig.resetWinnerDataTime || 300000)) > Date.now()
          showLbWinnerAnimation && blocks.leaderboard.current?.showWinnerAnimation(table.lbWinnerData || {})
        }
        play('cardsDeal')
        const setTableTabCards = () => {
          if (params.userCards.length && !params.userCards?.every((card: CardType) => card === 'CB')) {
            sharedComponents.tableTabs?.current?.showTabCards(table.tableIndex, params.userCards)
          }
        }

        const userSeats = params.userSeats
          .filter((seat: any) => seat.cards.length > 0 && (params.userSeatId === seat.seatId || seat.state !== 'fold'))
          .map((seat) => ({ seatId: seat.seatId, cards: seat.cards }))

          ; (async () => {
          try {
            await blocks.dealCards?.current?.dealCards(shouldAnimate, params.userSeatId ?? -1, theme.frontCardType, theme.backCardType, userSeats)
            await blocks.dealCards?.current?.openCards(theme.frontCardType, theme.backCardType, true, false, shouldAnimate, userSeats, params.userSeatId, setTableTabCards)
          } catch (err) {
            onCatch(err)
          }
        })()

      } else if (event === 'table-deal-cards-show-cards') {
        await blocks.dealCards?.current?.showCards(theme.frontCardType, theme.backCardType, shouldAnimate, params, gameState?.userSeatId)
      } else if (event === 'table-deal-cards-remove-cards') {
        blocks.dealCards?.current?.removeCards(params.seatId, false)
      } else if (event === 'table-deal-cards-dim-cards') {
        blocks.dealCards?.current?.dimCards(params.seatId, shouldAnimate)
      } else if (event === 'table-rabbit-show' && store.AppStaticConfigStore.rabbitCardsConfig?.rabbitCardsEnabled) {
        blocks.rabbitCards?.current?.initCards(theme, params.isDoubleBoard)
        modals.rabbit?.current?.show()
      } else if (event === 'table-rabbit-run') {
        const openCardsLength = params?.openCards?.reduce((total: number, curr: []) => total + curr.length, 0)
        const betRoundName = getBetRoundNameForRabbitCards(openCardsLength || 0, params.isDoubleBoard)
        blocks.rabbitCards?.current?.runCards(params, betRoundName)
        modals.rabbit?.current?.hide()
        if (params?.rabbitMessage) {
          modals.gameMessage?.current?.show({ id: TOURNEY_MESSAGES.RABBIT, message: params?.rabbitMessage })
        }
      } else if (event === 'table-interactive-rit-actions-show') {
        modals.interactiveActionButton.current.show(params.ritOptions, params.ritTimer, params.lastAction, params.id)
        const activeTable = store.PokerTables.activeTable
        if (table.id !== activeTable?.id) {
          sharedComponents.tableTabs?.current?.setTabTimer(table.tableIndex, '!')
        }
      } else if (event === 'table-interactive-rit-actions-hide') {
        modals.interactiveActionButton.current.hide(params.id)
      } else if (event === 'table-interactive-message-show') {
        modals.interactiveMessage.current.show(params.id, params.message, params.time, params.runId)
        sharedComponents.tableTabs?.current?.hideTabTimer(table.tableIndex)
      } else if (event === 'table-interactive-message-hide') {
        modals.interactiveMessage.current.hide()
      } else if (event === 'table-open-cards-shift-down') {
        if (params.roundName) {
          blocks.openCards?.current?.shiftCardsDown(shouldAnimate, params.roundName)
        }
      } else if (event === 'table-open-cards-open') {
        play('communityCards')
        const displayHandStrength = () => { // Passing this as a callback so that hand strength will only update after table card animation completes
          if (!table?.newGameEngine) {
            if (params.handStrength) {
              const handStrengths = [params.handStrength]
              if (params.handStrengthDoubleBoard) handStrengths.push(params.handStrengthDoubleBoard)
              modals.handStrength.current?.show(handStrengths)
            } else {
              modals.handStrength.current?.hide()
            }
          }
        }

        const openCards = params.openCards
        gameState.setState({ openCards })
        const animate = params.shouldAnimate ?? shouldAnimate // TODO: [Manish] remove this after use-game-tests testing
        blocks.openCards?.current?.open(animate, openCards, theme.frontCardType, theme.backCardType, params.isDoubleBoard, displayHandStrength, params.allTurns).catch(onCatch)
        sharedComponents.handHistory?.current?.updateDealerChatActions()
        // blocks.bankChips?.current?.animateSplashPot()
      } else if (event === 'table-open-cards-reset') {
        blocks.openCards?.current?.reset(shouldAnimate)
        gameState.setState({ openCards: [] })
      } else if (event === 'table-open-cards-best-cards') {
        blocks.openCards?.current?.showBestCards(params.openCards, params.isSecondBoard, params.winType)
        blocks.dealCards?.current?.showBestCards(params.userCards)
      } else if (event === 'table-shift-seats') {
        shiftSeats(params.userSeatId, shouldAnimate)
      } else if (event === 'table-rit-show') {
        if (store.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled && params.isInteractiveRit) {
          modals.ritBadge?.current?.show(params.runItTwicePlusOne ? RITType.RIT_2_1 : RITType.RIT)
        } else if (!store.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled && params.isLegacyRit) {
          blocks.rit?.current?.show(shouldAnimate)?.catch(onCatch)
        }
      } else if (event === 'table-rit-hide') {
        if (store.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled) {
          modals.ritBadge?.current?.hide()
        } else {
          blocks.rit?.current?.hide(shouldAnimate)?.catch(onCatch)
        }
      } else if (event === 'table-win-percentage') {
        const equities: IEquites = params.equities as IEquites
        let showDrawingDead = false
        Object.keys(equities || {}).forEach((seatIndex: string) => {
          const winOuts = isOutsEnabled ? equities[seatIndex].winOuts : -1
          const tieOuts = isOutsEnabled ? equities[seatIndex].tieOuts : -1
          const showOutsTooltip: boolean = isOutsEnabled && Number(seatIndex) === Number(gameState?.userSeatId) && store.AppStateStore.equityOutsTooltipCount < outsTooltipCount
          blocks.dealCards?.current?.showPercentage(seatIndex, equities[seatIndex].equity, equities[seatIndex].isAhead, winOuts, tieOuts, showOutsTooltip, params.isDoubleBoard)
          if (!showDrawingDead && winOuts === 0 && tieOuts === 0) {
            showDrawingDead = true
          }
        })

        if (showDrawingDead) {
          play('drawingDead')
        } else {
          if (playShowdownSoundRef.current) {
            play('showdown')
            playShowdownSoundRef.current = false
          }
        }
      } else if (event === 'table-top-up-show-status') {
        if (params?.isTopUpSuccess) {
          sharedComponents?.topUpButton?.current?.[table.roomId]?.topUpSuccess()
        } else {
          store.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.REQUESTED,
            error: `${params.topUpMessage}`
          }, { translate: false, priority: ToasterPriority.HIGH })
        }
      } else if (event === 'topup-arrow-animate') {
        sharedComponents?.topUpButton?.current?.[table.roomId]?.setArrow(params?.isTransactionWinnings, params.transferableStack)
      } else if (event === 'table-buyout-status-show') {
        if (params?.id === GAME_MESSAGES.HAND_END_BUYOUT_SUCCESS) {
          if (sharedComponents?.topUpButton?.current?.[table.roomId]?.chipsOffloadSuccess) {
            sharedComponents.topUpButton.current[table.roomId].chipsOffloadSuccess(params.transferredChips)
            play('delightWinning', false, true)
          }
        } else {
          store.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.FAILURE,
            error: `${params?.message}`
          }, { translate: false, priority: ToasterPriority.HIGH })
        }
      } else if (event === 'table-rebuy-status') {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.REQUESTED,
          error: `${params.reBuyMessage}`
        }, { translate: false, priority: ToasterPriority.HIGH })
      } else if (event === 'table-add-on-status') {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.REQUESTED,
          error: `${params.addOnMessage}`
        }, { translate: false, priority: ToasterPriority.HIGH })
      } else if (event === 'table-user-update-player-notes') {
        const { userName, userId } = params
        const { userSeats = [] } = gameState
        const currentUser = userName ? userSeats.find(seat => seat.username === userName) : userSeats.find(seat => seat.userId === userId)
        updateBorder(currentUser?.seatId, userId)
      } else if (event === 'table-set-user-avatar') {
        if (table.userSeated && gameState?.userSeats) {
          const currentUser = gameState?.userSeats.find(seat => seat.seatId === gameState?.userSeatId)
          if (currentUser) currentUser.avatarId = params.avatarId
          blocks.player?.current?.getByIndex(gameState?.userSeatId)?.setAvatar(params.avatarId, params.activeAvatar, params.avatarExternalImage)
        }
      } else if (event === 'table-bounty-show') {
        const bountyChipsArr = params.seats.map(seat => {
          const bountyAmount = convertNumberToCommasKLC(
            seat.bountyAmount,
            true,
            false,
            true
          )
          return { ...seat, bountyAmount }
        })
        bountyChipsArr.forEach((bounty) => {
          const bountyChip = blocks.player?.current?.getByIndex(bounty.seatId)?.getBountyChip()
          if (bounty.showBounty) {
            bountyChip.show(bounty.bountyAmount)
          } else {
            bountyChip.hide()
          }
        })
      } else if (event === 'table-bounty-hide-chip') {
        blocks.player?.current?.getByIndex(params.seatId)?.getBountyChip()?.hide()
      } else if (event === 'table-player-hand-strength-meter-show') {
        if (store.PokerTables.isShowHandStrengthSelected) {
          const handStrengths: string[] = []
          if (params.handStrength) handStrengths.push(params.handStrength)
          if (params.handStrengthDoubleBoard) handStrengths.push(params.handStrengthDoubleBoard)
          modals.handStrength.current?.show(handStrengths)
        }
      } else if (event === 'table-player-hand-strength-meter-hide') {
        modals.handStrength.current?.hide()
      } else if (event === 'table-player-highlight-cards') {
        store.AppStaticConfigStore?.highlightCardsConfig?.enabledGameIds?.includes(table.gameId) && blocks.openCards?.current?.highlightCards([...(params.bestHandCards || []), ...(params.bestHandCardsDoubleBoard || [])])
        store.AppStaticConfigStore?.highlightCardsConfig?.enabledGameIds?.includes(table.gameId) && blocks.dealCards?.current?.highlightCards([...(params.bestHandCards || []), ...(params.bestHandCardsDoubleBoard || [])])
      } else if (event === 'table-update-dealer-chat-actions') {
        sharedComponents.handHistory?.current?.updateDealerChatActions()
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
        modals.raiseAction?.current?.hide()
        blocks.timeExtra?.current?.hidePreflopTimer()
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
      } else if (event === 'table-maintenance-message-show') {
        store.ToasterStore.showNotification({
          title: translate('pokerTable.serverMaintenanceHeader'),
          description: String(params?.message) || translate('pokerTable.serverMaintenanceMessage'),
          imageUrl: images.image_maintenance_icon.uri,
          data: '',
          messageId: '',
          sentTime: 0,
          duration: 10000,
          redirectionData: {}
        })
      } else if (event === 'table-player-ev-chop-action-show') {
        const btnConfig = table?.c?.gameState?.gameType === GAME_TYPE.All_IN_OR_FOLD ? EV_KEYS.aof : EV_KEYS.cash
        modals.interactiveActionButton.current?.show(btnConfig, params.displayTime ?? 0, null, params.id, {
          evCashoutPot: params.potAmount,
          evCashoutAmount: params.payOut
        })
      } else if (event === 'table-player-ev-chop-action-hide') {
        if (params.interactiveAction !== undefined) return
        modals.interactiveActionButton?.current.hide(params.id)
      } else if (event === 'table-game-message-show') {
        modals.gameMessage?.current?.show(params)
      } else if (event === 'table-game-message-hide') {
        modals.gameMessage?.current?.hide()
      } else if (event === 'table-players-left-show') {
        if (showPlayerEliminationAnimation && params?.playersLeft > 1) {
          blocks.detailsNew?.current?.showPlayersLeft(params.playersLeft)
          play('drawingDead', true, true)
        }
      } else if (event === 'table-players-left-hide') {
        blocks.detailsNew?.current?.hidePlayersLeft()
      } else if (event === 'table-tourney-message-show') {
        const isSng = gameState?.isSng
        if (isSng && params.gameTableMessagesDetails) {
          const messageId = params.gameTableMessagesDetails?.id
          if (messageId === TOURNEY_MESSAGES.FINISHED) {
            params.gameTableMessagesDetails.message = translate('sitAndGo.sitAndGoFinished')
          } else if (messageId === TOURNEY_MESSAGES.CANCELLED) {
            params.gameTableMessagesDetails.headerLabel = translate('sitAndGo.sitAndGoCancelled')
            params.gameTableMessagesDetails.message = translate('sitAndGo.sitAndGoCancelledDesc')
          } else if (messageId === TOURNEY_MESSAGES.RESCHEDULED) {
            params.gameTableMessagesDetails.headerLabel = translate('sitAndGo.sitAndGoReschedule')
            params.gameTableMessagesDetails.message = translate('sitAndGo.sitAndGoRescheduleDesc')
          } else if (messageId === TOURNEY_MESSAGES.TIMES_UP) {
            params.gameTableMessagesDetails.headerLabel = translate('sitAndGo.sitAndTimesUp')
            params.gameTableMessagesDetails.message = translate('sitAndGo.sitAndTimesUpDesc')
          }
        }
        if (params.gameTableMessagesDetails?.id === NGE_TOURNEY_MESSAGES.TOURNEY_PAUSED) {
          const resumeEpoch = params?.gameTableMessagesDetails?.secondaryEpochTime
          const dateTime = formatDate(resumeEpoch, DATE_FORMAT.DO_MMM_at_H_MM_A)
          params.gameTableMessagesDetails.message = (params.gameTableMessagesDetails.message as string)?.replace('__RESUME_TIME__', dateTime) ?? ''
        }
        modals.tourneyMessage?.current?.show(params.gameTableMessagesDetails)
        if (params.gameTableMessagesDetails?.id === TOURNEY_MESSAGES.BLINDS_UP) {
          playRemoteAudio('blindsUp', true, false)
        } else if (params.gameTableMessagesDetails?.id === TOURNEY_MESSAGES.TABLE_SHIFTED) {
          playRemoteAudio('notification1', true, false)
        }

        if (showTourneyStatsOnBreak && params.gameTableMessagesDetails?.id === TOURNEY_MESSAGES.BREAK_STARTING) {
          modals.tourneyStatistics.current?.show(0)
        }

        // show festivities animation when hand starts
        if (store.AppStateStore?.showFestivities) {
          modals.festivities.current?.show()
        }
      } else if (event === 'table-tourney-message-hide') {
        modals.tourneyMessage?.current?.hide()
      } else if (event === 'table-tourney-message-hide-bubble') {
        modals.tourneyMessage?.current?.hideBubble()
      } else if (event === 'table-tourney-message-hide-rebuy') {
        modals.tourneyMessage?.current?.hideRebuy()
      } else if (event === 'table-tourney-break-show') {
        modals.tourneyBreak?.current?.show(params.gameTableMessagesDetails)
      } else if (event === 'table-tourney-break-hide') {
        modals.tourneyBreak?.current?.hide()
      } else if (event === 'table-tourney-break-timer-set') {
        modals.tourneyBreak?.current?.setTimer(params.tourneyBreakTimer)
      } else if (event === 'table-tourney-break-new-show') {
        const tourneyBreakData: ITourneyBreakData = params.breakTimer
        modals.tourneyBreakNew?.current?.show(tourneyBreakData)
        if (tourneyBreakData?.showTourneyStats && showTourneyStatsOnBreak) {
          modals.tourneyStatistics.current?.show(tourneyBreakData?.timeLeft || 0)
        }

        Logger.log(`DEBUG::table-tourney-break-new-show::1 - isTableClosed - ${table?.isTableClosed} - isFinalTableBreak - ${tourneyBreakData?.isFinalTableBreak}`)

        if (!table?.isTableClosed && tourneyBreakData?.isFinalTableBreak) {
          const {
            enabled: isFTAnimationEnabled = false,
            animationThreshold: ftAnimationThreshold = 15000,
            themeChangeDelay: ftThemeChangeDelay = 2000
          } = store.AppStaticConfigStore.tournamentConfig?.ftAnimationConfig || {}
          Logger.log(`DEBUG::table-tourney-break-new-show::2 - isFTAnimationEnabled - ${isFTAnimationEnabled} - ftThemeChangeDelay - ${ftThemeChangeDelay} - ftThemeChangeDelay - ${ftThemeChangeDelay}`)
          if (isFTAnimationEnabled) {
            const currentTimestamp = Date.now()
            const timeElapsed = currentTimestamp - (tourneyBreakData?.breakStartTimeStamp || 0)
            Logger.log(`DEBUG::table-tourney-break-new-show::3 - currentTimestamp - ${currentTimestamp} - breakStartTimeStamp - ${tourneyBreakData?.breakStartTimeStamp} - timeElapsed - ${timeElapsed}`)
            if (timeElapsed < ftAnimationThreshold) {
              modals.ftAnimation?.current?.show()
              updateTourneyTheme(ftThemeChangeDelay, 'UseGameEvents::table-tourney-break-new-show')
            } else {
              updateTourneyTheme(0, 'UseGameEvents::table-tourney-break-new-show')
            }
          } else {
            updateTourneyTheme(0, 'UseGameEvents::table-tourney-break-new-show')
          }
        }
      } else if (event === 'table-tourney-break-new-hide') {
        modals.tourneyBreakNew?.current?.hide()
        modals.tourneyStatistics.current?.hide()
      } else if (event === 'table-tourney-start-show') {
        blocks.tournamentStart?.current?.show(params?.countDownTime || 0)
      } else if (event === 'table-tourney-notification-show') {
        const { type, data = {} } = params

        if (!type || table?.isTableClosed) {
          return
        }

        if (type === TourneyMicroNotificationType.YOUR_ARE_IN_ITM && isITMAnimationEnabled) {
          const isWinnerPopupVisible = modals.winnerPopupNew?.current?.isVisible?.()
          if (!isWinnerPopupVisible) {
            modals.bubbleAnimation?.current?.hide()
            modals.itmAnimation?.current?.show()
          }
        } else {
          if (isTournamentNudgeEnabled) {
            if (type === TourneyMicroNotificationType.STAR_PLAYER_JOINED && !showStarPlayerJoined) {
              return
            }
            if (type === TourneyMicroNotificationType.LATE_REG_FINISHED && !showLateRegFinished) {
              return
            }
            if (type === TourneyMicroNotificationType.YOUR_ARE_IN_ITM && !showYouAreInITM) {
              return
            }
            blocks.tourneyMicroNotification?.current?.show(type, data, tournamentNudgeDuration)
            if ([
              TourneyMicroNotificationType.PAY_JUMP,
              TourneyMicroNotificationType.PAY_JUMP_TICKET,
              TourneyMicroNotificationType.YOUR_ARE_IN_ITM,
              TourneyMicroNotificationType.LATE_REG_FINISHED
            ].includes(type)) {
              play('delightWinning', false, true)
            }
          }
        }

      } else if (event === 'table-tourney-start-hide') {
        blocks.tournamentStart?.current?.hide()
      } else if (event === 'table-add-on-action-show') {
        if (!store.AppStateStore.shouldShowRGModal()) {
          modals.addOnAction?.current?.show()
        }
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
      } else if (event === 'table-rejoin-modal-show') {
        const joinNowHandler = () => {
          modals?.commonMessage?.current?.hide(true)
          if (table?.newGameEngine) {
            table.reJoinTable()
          }
        }

        const exitTableHandler = () => {
          const activeTable = store.PokerTables.activeTable
          activeTable?.setTableExiting(true)
          if (store.PokerTables.openTables?.length <= 1) {
            modals?.commonMessage?.current?.hide(true, true)
          }
          // Added setTimeout so that we navigate first and then exit the table
          setTimeout(() => {
            store.PokerTables.exitTable(activeTable, true)
          }, 60)
        }

        if (!table.isTourney) {
          modals?.commonMessage?.current?.show({
            header: 'Auto Sit-Out',
            message: params.message,
            buttons: [
              { label: 'Leave & Exit', handler: exitTableHandler, customStyle: { backgroundColor: colors.palette.redAE3 } },
              { label: 'Join Now', handler: joinNowHandler, customStyle: { backgroundColor: colors.palette.green04 } }
            ],
            hideOnBackdropPress: false,
            messageStyle: { fontSize: 12 }
          })
        }
      } else if (event === 'table-rejoin-modal-hide') {
        modals?.commonMessage?.current?.hide(true)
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

        // Removing the userSeats.length check because of race condition in taking seat. this logic should be handled at backend anyway
        if (!gameState?.userSeated && (gameState?.userSeatId === -1 || gameState?.userSeatId === null)) {
          modals.joinWaitingList?.current?.show(params)
        }
      } else if (event === 'table-waiting-list-hide') {
        modals.joinWaitingList?.current?.hide()
      } else if (event === 'table-rebuy-show') {
        if (!store.AppStateStore.shouldShowRGModal()) {
          modals.rebuy?.current?.show(params.gameReBuyDetails)
        }
      } else if (event === 'table-rebuy-hide') {
        modals.rebuy?.current?.hide()
      } else if (event === 'table-rebuy-modal-show') {
        if (!store.AppStateStore.shouldShowRGModal()) {
          modals.rebuyNew?.current?.show(params as IRebuyTimerData)
        }
      } else if (event === 'table-rebuy-modal-hide') {
        modals.rebuyNew?.current?.hide()
      } else if (event === 'table-common-message-show') {
        const topUpAction = () => {
          modals.commonMessage.current?.hide()
          sharedComponents.topUp.current?.show(gameState)
        }

        const zoomBuyIn = (): void => {
          modals.commonMessage.current?.hide()
          store.BuyinModalStore.setBuyInModalData(params.zoomBuyIn)
        }
        const roomId = table.roomId
        const leaveSeatAction = (): void => {
          try {
            const table = store.PokerTables.openTables?.find((table) => table.roomId === roomId)
            table?.quitLobby(gameState?.userSeatId)
            modals.commonMessage.current?.hide()
          } catch (error) {
            Logger.error(`UseGameEvents::leaveSeatAction - error: ${error}`, error)
          }
        }
        params.gameTableMessagesDetails.topUpAction = params.zoomBuyIn ? zoomBuyIn : topUpAction
        params.gameTableMessagesDetails.leaveSeatAction = leaveSeatAction
        if (params.gameTableMessagesDetails.id !== 299 || !gameState.isTourney) {
          modals.commonMessage.current?.show(params.gameTableMessagesDetails)
        }
      } else if (event === 'table-block-user') {
        modals.buyIn?.current?.hide()
        modals.commonMessage?.current?.show(params)
      } else if (event === 'table-details-set-config') {
        blocks.detailsNew?.current?.setNGEGameConfig(params)
      } else if (event === 'table-details-set-data') {
        blocks.details?.current?.setData(params)
      } else if (event === 'table-details-set-server-name') {
        modals.gameInfo?.current?.setServerName(params.serverAddress)
      } else if (event === 'table-buy-in-open') {
        modals.buyIn.current.show(gameState, null, table.tableIndex, true)
      } else if (event === 'table-buy-in-hide') {
        modals.buyIn.current.hide()
      } else if (event === 'table-zoom-buy-in-open') {
        store.BuyinModalStore.setBuyInModalData({ ...params, screenName: 'PokerTableMain' })
      } else if (event === 'table-zoom-buy-in-hide') {
        store.BuyinModalStore.setBuyInModalData(null)
      } else if (event === 'table-deal-making-get-data') {
        const isDealMaking = gameState?.isDealMaking
        if (isDealMaking) {
          table.c.getDealMakingData(false)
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
            params.message = translate('sitAndGo.tourneyFinishOnDealSuccessful')
          } else if (messageId === 324) {
            params.message = translate('sitAndGo.dealUnsuccessful')
          }
        }
        modals.dealMessage?.current?.show(params)
      } else if (event === 'table-deal-making-message-hide') {
        modals.dealMessage?.current?.hide()
      }

      // NGE - Deal Making Events Start
      else if (event === 'table-deal-making-player-hide-deal-status') {
        clearAllDealStatus()
      }

      else if (event === 'table-deal-making-action-new-show') {
        modals.dealActionNew?.current?.show()
      } else if (event === 'table-deal-making-action-new-hide') {
        modals.dealActionNew?.current?.hide()
      }

      else if (event === 'table-deal-making-message-new-show') {
        if (params) {
          modals.dealMessageNew?.current?.show(params.message)
        }
      } else if (event === 'table-deal-making-message-new-hide') {
        modals.dealMessageNew?.current?.hide()
      }

      else if (event === 'table-deal-making-new-list-update') {
        if (params?.dealMakingInfo) {
          modals.dealNew?.current?.updateData(params.dealMakingInfo as IDealMakingInfo)
        }
      } else if (event === 'table-deal-making-new-list-hide') {
        modals.dealNew?.current?.hide(true)
      }
      // NGE - Deal Making Events End

      else if (event === 'table-player-tab-timer-show') {
        table.setTableTabTimer(true)
      } else if (event === 'table-player-tab-timer-hide') {
        if (!gameState?.isBuyInOpen) {
          sharedComponents.tableTabs?.current?.hideTabTimer(table.tableIndex)
        }
        table.setTableTabTimer(false)
      } else if (event === 'table-bomb-pot-show') {
        modals.bombPot.current?.show(params)
      } else if (event === 'table-bomb-pot-reset') {
        modals.bombPot.current?.reset()
      } else if (event === 'table-personalized-targets-show') {
        blocks.personalizedTargets?.current?.show(params)
      } else if (event === 'table-personalized-targets-hide') {
        blocks.personalizedTargets?.current?.hide(params.hideBlock)
      } else if (event === 'table-splash-the-pot-show') {
        blocks.splashThePot?.current?.show(params)
      } else if (event === 'table-splash-the-pot-hide') {
        blocks.splashThePot?.current?.hide(params)
      } else if (event === 'table-splash-the-pot-illusion') {
        blocks.splashThePot.current?.showSplashAnimation({ amount: 0, isMegaSplash: false })
      } else if (event === 'table-splash-the-pot-drop') {
        const showSplashAnimation = !gameState?.isSelfPowerUpInProgress
        gameState.isSplashInProgress = showSplashAnimation
        blocks.splashThePot.current?.showSplashAnimation(params, showSplashAnimation)
      } else if (event === 'table-splash-the-pot-amount') {
        gameState.isSplashInProgress = false
        blocks.splashThePot.current?.showSplashAnimation(params, false)
      } else if (event === 'table-splash-the-pot-animation-hide') {
        gameState.isSplashInProgress = false
      } else if (event === 'table-mega-splash-show') {
        const dropAmountInBB = Math.round(parseInt(params?.amount || 1) / parseInt(params?.bigBlind || 1))
        if (dropAmountInBB < megaSplashNotificationThresholdBB) {
          return
        }
        const table = store.PokerTables.openTables?.find((table) => table.roomId === params.roomId)
        if (!table) {
          const containerStyle = {}
          const { isSplashV2Enabled } = store.AppStaticConfigStore?.splashThePotV2Config || {}
          const splashAsset = isSplashV2Enabled ? 'splash_v2_stats_icon' : 'splash_pot_icon'
          const actionButton = store.PokerTables.canJoinTables && 'View Table'
          const actionButtonStyle = {}

          store.ToasterStore.showNotification({
            title: String(params?.title),
            description: String(params?.message),
            imageUrl: getImage(splashAsset).uri,
            data: '',
            messageId: params.tableId,
            sentTime: 0,
            duration: 10000,
            redirectionData: params,
            containerStyle,
            actionButton,
            actionButtonStyle
          })
        }
      } else if (event === 'chips-offload-eligibility-message-show') {
        if (!params.difference) return
        store.ToasterStore.showNotification({
          description: `You are ${Math.ceil(params.difference / (gameState.gameBigBlind ?? 1))}BB away from unlocking chip offloading. Secure your winnings without leaving the table!`,
          imageUrl: getImage('chips_offload_icon').uri,
          imageStyle: { height: 24, width: 24 },
          data: '',
          sentTime: 0,
          duration: 10000,
          messageId: params?.gameHandId
        })
      } else if (event === 'table-player-tab-cards-show') {
        if (params.userCards.length && !params.userCards?.every((card: CardType) => card === 'CB')) {
          sharedComponents.tableTabs?.current?.showTabCards(table.tableIndex, params.userCards)
        }
      } else if (event === 'table-player-tab-cards-hide') {
        sharedComponents.tableTabs?.current?.hideTabCards(table.tableIndex)
      } else if (event === 'table-chat-message') { // Confirm this logic
        const { userId } = store.AuthStore
        if ((userId === params.chatMessage.userId) ||
          (!store.PokerTables.isChatMuteAll && !(params.chatMessage.seatId === -1 && store.PokerTables.isSpectatorChatMuted))) {
          gameState?.setState({ chatMessages: [params.chatMessage, ...(gameState.chatMessages || [])].slice(0, 20) })
          sharedComponents.chat?.current?.addMessage?.()
        }
      } else if (event === 'table-user-seated') {
        table.setUserSeated(params.userSeated)
        if (params.userSeated) {
          const isMember = store.AICStore.aicMemberData.aicActiveMember
          const showAicInfoPopUp = table.newGameEngine && !table.isPrivateTable && !table.isTourney && store?.AppStateStore?.showAicInfoPopUp
          if (isMember && showAicInfoPopUp) {
            const styles = aicGameComponentMakeStyles(colors, true)
            const bottomSheetData = {
              header: '',
              message: '',
              children: <AllInClubMembershipBenefits />,
              snapPoints: [600],
              backgroundStyle: styles.BottomSheetBackgroundStyle,
              animationConfigs: { duration: 300 },
              containerStyle: styles.BottomSheetContainerStyle,
              handleComponent: null
            }
            store?.ToasterStore.showBottomSheetDialog(bottomSheetData)
            store?.AppStateStore?.setAicInfoPopUpCount(store.AppStateStore.aicInfoPopUpCount + 1)
            trackEventCleverTap(TRACK_EVENTS.GAME_TABLE_AIC_BENEFITS_MODAL_VIEWED, store.AuthStore, {
              list_type: getGameListType(gameState),
              game_type: GameVariants[gameState?.gameId],
              big_blind: gameState?.gameBigBlind,
              min_buyin: gameState?.gameMinBuyIn,
              max_buyin: gameState?.gameMaxBuyIn
            })
          } else {
            PokerGameUtils.showInfoPopup(sharedComponents, modals, table)
          }
        }
      } else if (event === 'table-update-theme') {
        const { tableThemeId, deskType, backgroundType, isFinalTable, isMegaSplash, duration } = params

        const tableThemeSettings = table.tableThemeSettings
        let deskTheme = tableThemeSettings.deskType
        let backgroundTheme = tableThemeSettings.backgroundType
        const isTourney = table.isTourney

        if (isTourney) {
          if (table.newGameEngine) {
            deskTheme = tableThemeId || tableThemeSettings.deskType
            backgroundTheme = tableThemeId || tableThemeSettings.backgroundType
          } else if (isFinalTable) {
            deskTheme = backgroundTheme = gameState?.finalTableThemeId || 0
          } else if (tableThemeId) {
            deskTheme = backgroundTheme = tableThemeId
          }
        }

        if (deskType && backgroundType) {
          deskTheme = deskType
          backgroundTheme = backgroundType
        } else if (isMegaSplash && store.AppStaticConfigStore.splashThePotConfig?.isSplashThemeEnabled) {
          deskTheme = table.isTableAllInFold ? 'megaSplashDeskAof' : 'megaSplashDesk'
          backgroundTheme = table.isTableAllInFold ? 'megaSplashBackgroundAof' : 'megaSplashBackground'
        }

        sharedComponents.desk.current?.[table.roomId]?.setSource(getTheme(TableThemeType.DESK, { id: deskTheme, isTourney }), duration)
        sharedComponents.background.current?.[table.roomId]?.setSource(getTheme(TableThemeType.BACKGROUND, { id: backgroundTheme, isTourney }), duration)
      } else if (event === 'table-throw-objects-show') {
        if (!shouldAnimate) return null
        // Remove emoji first to show throwables
        blocks.emoji?.current?.getByIndex(params.toSeatId)?.reset()
        blocks.emoji?.current?.getByIndex(params.fromSeatId)?.throwEmoji(params.toSeatId, Number(params.objectId), params.fromSeatId)
      } else if (event === 'table-throw-objects-hide') {
        blocks.emoji?.current?.getByIndex(params.seatId)?.reset()
      } else if (event === 'table-throw-objects-message') {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: `${params.message}`
        }, { translate: false, priority: ToasterPriority.HIGH })
      } else if (event === 'table-closed-message') {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: `${params.message}`
        }, { translate: false })
      } else if (event === 'table-zoom-exit') {
        sharedComponents.menu?.current?.exitZoomTable?.()
      } else if (event === 'table-show-finding-opponents') {
        modals.findingOpponents?.current?.show()
      } else if (event === 'table-hide-finding-opponents') {
        modals.findingOpponents?.current?.hide()
      } else if (event === 'table-zoom-update-hand-id') {
        modals.gameInfo?.current?.updateHandId(params.message)
      } else if (event === 'table-update-server-latency') {
        modals.gameInfo?.current?.updateServerLatency(params.serverLatency)
      } else if (event === 'table-player-zoom-fold') {
        // TODO: [AVNEET] Remove when tested (moved this logic to play when showing finding opponents modal)
        // play('zoomFastFold')
      } else if (event === 'table-common-message-modal-hide') {
        modals.commonMessage?.current?.hide()
      } else if (event === 'table-details-show-leaderboard-data') {
        if (!table?.isTourney && !table?.isPracticeTable) {
          Logger.log('Showing Table Leaderboard Data - ', params)
          blocks.detailsNew?.current?.showLeaderboardData(params)
        }
      } else if (event === 'table-details-show-tournament-rank') {
        if (table.newGameEngine && table?.isTourney) {
          blocks.detailsNew?.current?.setTournamentUserDynamicData(params as IUserDynamicLobbyData)
        }
      } else if (event === 'table-show-straddle-button') {
        modals.straddle?.current.show()
      } else if (event === 'table-hide-straddle-button') {
        modals.straddle?.current.hide()
      } else if (event === 'table-check-power-up-status') {
        if (!store.AppStaticConfigStore?.aicConfig?.table?.enabled) {
          return
        }
        blocks.allInClub?.current?.calculateAndDisplayPowerUpDetails()
        const currentUser = gameState?.userSeats.find(seat => seat.seatId === gameState?.userSeatId)
        if (currentUser && currentUser.seatId >= 0) {
          const aicStatusParams: { seats: Array<{ userId: number; seatId: number }>; showPowerUpAnimation: boolean; powerUpAnimationEnded: boolean } = {
            seats: [{
              seatId: currentUser.seatId,
              userId: currentUser.userId
            }],
            showPowerUpAnimation: params?.showPowerUpAnimation ?? false,
            powerUpAnimationEnded: params?.powerUpAnimationEnded ?? false
          }
          table.c.fireAnimationEvent('table-get-latest-aic-status', aicStatusParams)
        }
      } else if (event === 'table-aic-self-power-up') {
        if (!store.AppStaticConfigStore?.aicConfig?.table?.enabled) return
        if (gameState.isSplashInProgress) {
          gameState.isSelfPowerUpInProgress = false
          return
        }
        gameState.isSelfPowerUpInProgress = true
        modals.aicPowerUp?.current?.show()
      } else if (event === 'table-aic-self-power-up-ended') {
        if (!store.AppStaticConfigStore?.aicConfig?.table?.enabled) return
        gameState.isSelfPowerUpInProgress = false
        table.c?.fireAnimationEvent('table-check-power-up-status', { showPowerUpAnimation: true, powerUpAnimationEnded: true })
      } else if (event === 'table-get-latest-aic-status') {
        if (!store.AppStaticConfigStore?.aicConfig?.table?.enabled) {
          return
        }
        if (params.seats?.length) {
          const statsUsers: StatsUsersInterface[] = params.seats.map((user: { userId: number; seatId: number }) => ({
            userId: user?.userId, seatId: user?.seatId
          }))
          table.getGameAICStatus(statsUsers, params.showPowerUpAnimation ?? false, params.powerUpAnimationEnded ?? false).then(() => {})
        }
      } else if (event === 'table-update-latest-aic-status') {
        if (!store.AppStaticConfigStore?.aicConfig?.table?.enabled) {
          return
        }
        if ((params.seatId === 0 || params.seatId)) {
          const player: BlockPlayerRef | null = blocks.player?.current?.getByIndex(params.seatId)
          if (player) {
            const aicData = params.data as IAICMemberData || (undefined as unknown as IAICMemberData)
            player.setAICData(params.data as IAICMemberData)
            if (aicData?.isPowerActive && aicData?.isOpponent && aicData?.showPowerUpAnimation) {
              play('aicOpponentPowerUp')
            }
          }
        }
      } else if (event === 'table-get-latest-vpip') {
        if (params.seats?.length) {
          const statsUsers: StatsUsersInterface[] = params.seats.map((user: { userId: number; seatId: number }) => ({
            userId: user?.userId, seatId: user?.seatId
          }))
          table.getGamePlayerStats(statsUsers)
        }
      } else if (event === 'table-update-vpip') {
        if (params.seatId === 0 || params.seatId) {
          const player = blocks.player?.current?.getByIndex(params.seatId)
          if (player) {
            player.getStatus().setVpipValue(params.vpip)
          }
        }
      } else if (event === 'table-show-remove-chips') {
        modals.removeChips?.current?.show()
      } else if (event === 'table-leaderboard-show-winner-animation') {
        blocks.leaderboard.current?.showWinnerAnimation(table?.lbWinnerData || {})
      } else if (event === 'table-player-update-leaderboard-rank') {
        if (!gameState?.gameAnonymous && gameState?.userSeats?.length) {
          gameState.userSeats.forEach(seat => {
            const player = blocks.player?.current?.getByIndex(seat.seatId)
            if (player) {
              const topFiveUserOnTable = params.top_five?.find((topFiveUser: ObjectType) => [1, 2, 3].includes(Number(topFiveUser.rank)) && Number(topFiveUser.user_id) === Number(seat.userId))
              player.setLbRank(topFiveUserOnTable?.rank ? Number(topFiveUserOnTable.rank) : 0)
            }
          })
        }
      } else if (event === 'table-player-update-tourney-rank') {
        const topRanks = (params as IDynamicLobbyData)?.topRanks
        const allEqual = topRanks?.every((topFiveUser: IDynamicLobbyTopRanks) => topFiveUser?.rank === topRanks[0]?.rank)
        if (!allEqual && topRanks?.length && table.newGameEngine && table.isTourney && gameState?.userSeats?.length) {
          gameState.userSeats.forEach(seat => {
            const player = blocks.player?.current?.getByIndex(seat.seatId)
            if (player) {
              const topFiveUserOnTable = topRanks?.find((topFiveUser: IDynamicLobbyTopRanks) => [1, 2, 3].includes(Number(topFiveUser.rank)) && Number(topFiveUser.userId) === Number(seat.userId))
              player.setLbRank(topFiveUserOnTable?.rank ? Number(topFiveUserOnTable.rank) : 0)
            }
          })
        }
      } else if (event === 'table-update-tournament-dynamic-data') {
        if (table?.isTourney && table?.newGameEngine) {
          blocks.detailsNew?.current?.setTournamentDynamicData(params as IDynamicLobbyData)
          modals.tourneyBubble?.current?.setTournamentDynamicData(params as IDynamicLobbyData)
        }
      } else if (event === 'tournament-itm-animation-hide') {
        modals.itmAnimation?.current?.hide()
      } else if (event === 'tournament-bubble-animation-show') {
        const isWinnerPopupVisible = modals.winnerPopupNew?.current?.isVisible?.()
        if (isBubbleAnimationEnabled && !table?.isTableClosed && !isWinnerPopupVisible) {
          modals.bubbleAnimation?.current?.show()
        }
      } else if (event === 'tournament-bubble-animation-hide') {
        modals.bubbleAnimation?.current?.hide()
      } else if (event === 'tournament-ft-animation-hide') {
        modals.ftAnimation?.current?.hide()
      } else if (event === 'tournament-table-bubble-hide') {
        modals.tourneyBubble?.current?.hide()
      } else if (event === 'table-player-current-rank-update') {
        const player = blocks.player?.current?.getByIndex(params.seatId)
        player.setLbRank(table.lbCurrentRank || 0)
      } else if (event === 'table-details-reset-leaderboard-data') {
        blocks.detailsNew.current?.resetLeaderboardData()
        table.setLbCurrentRank(0)
        table.setLbWinnerData(null)
      } else if (event === 'responsible-gaming-error') {
        GameLobbyUtils.showRGModal({ errorCode: params.errorCode })
      } else if (event === 'table-trophy-info-show') {
        sharedComponents.trophyInfo.current?.show(params.trophy)
      } else if (event === 'table-update-npc-user') {
        const { npcEnabled } = store.AppStaticConfigStore.npcGlorifyConfig
        if (npcEnabled && table?.isTourney) {
          table?.c?.gameState?.userSeats?.forEach?.(({ userId, seatId }: { userId: string; seatId: number }) => {
            const isNPCPlayer = store.AppStateStore.npcTopRankers?.[userId]
            const player = blocks.player?.current?.getByIndex(seatId)
            if (isNPCPlayer && !player.isCrownVisible()) {
              play('npcGlorification', true)
              player?.showCrown(true)
            } else if (!isNPCPlayer && player.isCrownVisible()) {
              player?.hideCrown()
            }

            // check if NPC user info updated in user_seated doc
            const key = `T${table.tourneyId}_U${userId}`
            if (isNPCPlayer) {
              store.AppStateStore.updateNPCUserSeated(key)
            }
          })
        }
      } else if (event === 'table-state-restriction-check') {
        const { enabled, timeSpentToast } = store.AppStateStore.getUserStateRestrictedInfo()
        if (enabled) {
          table?.checkForStateRestriction(timeSpentToast, params.takeSeatTimestamp)
        }
      } else if (event === 'table-state-restriction-error') {
        GameLobbyUtils.showStateBannedError(params.message)
      } else if (event === 'table-update-user-settings') {
        store.PokerTables.setSettingsData(params)
      } else if (event === 'table-show-shared-splash-animation') {
        const { isSplashV2Enabled } = store.AppStaticConfigStore?.splashThePotV2Config || {}
        if (!isSplashV2Enabled) return
        Object.keys(params || {}).forEach((key) => {
          if (!Number.isInteger(Number(key))) return

          const userSeat = params[key] as SharedSplashItem
          const player = blocks.player?.current?.getByIndex(userSeat.seatId) as BlockPlayerRef
          if (!player?.getVisibility()) return

          const isCurrentUser = gameState?.currentUser?.userId === userSeat?.userId

          const isSitOut = !Object.keys(params)
            .filter(k => !isNaN(Number(k)))
            .some(k => (params[k] as SharedSplashItem).userId === gameState?.currentUser?.userId)

          if (isSitOut || !gameState?.userSeated) {
            player.showSplashSharedAmount(userSeat.sharedAmount)
          } else if (isCurrentUser) {
            player.showSplashSharedLottie(userSeat.sharedAmount, true)
          }

        })
      } else if (event === 'table-show-shared-splash-amount') {
        gameState?.userSeats?.forEach((userSeat) => {
          const player = blocks.player?.current?.getByIndex(userSeat.seatId) as BlockPlayerRef
          const isSitOut = userSeat.state === 'sitOut' || userSeat.state === 'waitingForBlinds' || userSeat.state === 'disconnectedNotPlaying'
          if (!player?.getVisibility() || isSitOut) return

          player.showSplashSharedAmount(params?.amount)
        })
      } else if (event === 'table-hide-shared-splash-amount') {
        gameState?.userSeats?.forEach((userSeat) => {
          const player = blocks.player?.current?.getByIndex(userSeat.seatId) as BlockPlayerRef
          if (!player?.getVisibility()) return

          player.hideSplashSharedAnimation()
        })
      } else if (event === 'table-ripple-offload-animation') {
        if (sharedComponents?.topUpButton?.current?.[table.roomId]) {
          if (params?.showRipple) {
            sharedComponents.topUpButton.current[table.roomId].showRippleAnimation()
          } else {
            sharedComponents.topUpButton.current[table.roomId].onAnimationFinish()
          }
        }
      }
    } catch (e) {
      onCatch(e)
    }

    return null
  }, [table, table?.c?.gameState])

  return {
    handleMain: (event, params) => handleMain(event, params)
  }

}
