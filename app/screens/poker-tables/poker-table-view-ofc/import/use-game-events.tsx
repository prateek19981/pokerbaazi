import { AicGetLatestStatus } from '@baazi-games/connector-services'
import { useCallback, useEffect } from 'react'
import {
  AvailableEvent,
  HAND_STRENGTH,
  HandStrength,
  Logger,
  OFCNotificationType,
  OpenFaceEvents,
  Player,
  PlayerStatusType,
  TIMER_STATE
} from '@services'
import { UseGamePoints } from './use-game-points'
import { PokerTableViewOFC } from '../../../../models/poker-tables/poker-table-view-ofc'
import { UseGameBlocks } from './use-game-blocks'
import { GameModals } from './use-game-modals'
import { SEAT_SHIFT_PROGRESS, SNACKBAR_STATUS, ToasterPriority } from '@constants'
import { AppHaptics } from '@baazi-games/rn-utils-haptics'
import { IAICMemberData, StatsUsersInterface, useStores } from '@models'
import { AudioPlayer, convertNumberToCommasKLC, GameLobbyUtils, ReanimatedUtils, RootNavigation, SoundType } from '@utils'
import { config } from '@config'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { autorun } from 'mobx'
import { SeatType } from '../blocks/game-players/components'
import { translate } from '@translate'
import { PokerGameUtils } from '../../poker-table-main/utils'
import { PokerModalUserInfoUtils } from '../../poker-modals/poker-modal-user-info/poker-modal-user-info.utils'
import { InitialMessageData, ModalInfoOFCInterface } from '../modals'
import { colors } from '@theme'
import { GamePlayerRef } from '../blocks'

export const useGameEvents = (
  table: PokerTableViewOFC,
  points: UseGamePoints,
  blocks: UseGameBlocks,
  modals: GameModals,
  sharedComponents: SharedComponentsRef
) => {

  const store = useStores()
  const gameState = table?.connector?.gameState

  const setPlayerSeatEmpty = (showEmpty: boolean): void => {
    blocks.players?.current?.getAll()?.forEach(player => {
      player.getSeat()?.setType?.(showEmpty ? SeatType.Empty : SeatType.None)
    })
  }

  const sortFantasyCards = (cards): void => {
    if (Array.isArray(cards)) {
      // sort by suits by default
      cards.sort((a: string, b: string) => {
        if (a?.charAt(1) === b?.charAt(1)) return 0
        else return a?.charAt(1) < b?.charAt(1) ? -1 : 1
      })
    }
  }

  const vibrate = useCallback(() => {
    try {
      if (table.canVibrate && !store.isAppMinimized) {
        AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Heavy)
      }
    } catch (err) {
      Logger.error(`Cannot vibrate: ${err}`, err)
    }
  }, [table])

  const play = useCallback(async (sound: SoundType, force = false) => {
    try {
      if (table.isAudible && !store.isAppMinimized && config.ENABLE_AUDIO) {
        await AudioPlayer.playSound(sound, force)
      }
    } catch (err) {
      Logger.error(`Cannot play sound: ${err}`, err)
    }
  }, [table])

  const handleLeaveSeat = (seatId: number, isSelfUserQuit: boolean): void => {
    try {
      if (isSelfUserQuit) {
        modals.commonMessage.current?.hide()
        modals.buyIn.current?.hide()
        blocks?.button.current?.hideAllButtons()
      }
      blocks.players.current?.getByIndex(seatId)?.getStatus()?.clean()
      sharedComponents.tableTabs.current?.hideTabTimer(table.tableIndex)

      const player = blocks.players?.current?.getByIndex(seatId)
      const { userSeated, userSeatId } = table.connector.gameState

      // if current user not seated on table or current user leaves seat then show plus button else empty icon
      if (!userSeated || (userSeated && seatId === userSeatId)) {
        player?.getSeat()?.setType?.(SeatType.None)

        blocks.players?.current?.getAll().forEach((player) => {
          if (player?.getSeat()?.getType?.() === SeatType.Empty) {
            player?.getSeat()?.setType?.(SeatType.None)
          }
        })
      } else {
        player?.getSeat()?.setType?.(SeatType.Empty)
      }

      if (player) {
        player.getStatus()?.clean()
        player.setVisibility(false)
      }

      // if user leaves seat clear user seat info from game state
      if (userSeated && seatId === userSeatId) {
        table.c.gameState.setState({ userSeatId: null, userSeated: false, userInGame: false })
      }
    } catch (error) {
      Logger.error(`handleLeaveSeat error - ${error}`, error)
    }
  }

  const handleExitTable = (seatId: number): void => {
    try {
      const { userSeated, userSeatId } = table.connector.gameState
      handleLeaveSeat(seatId, false)

      // exiting the table
      if (userSeated && seatId === userSeatId) {
        table?.setTableExiting(true)
        store.PokerTables.exitTable(table, true)
        const { currentRouteName } = store.NavigationState
        if (currentRouteName.includes('PokerTableMain') && !store.PokerTables.openTables?.length) {
          PokerGameUtils.goBackFromTable(RootNavigation, gameState)
        }
      }
    } catch (error) {
      Logger.error(`handleExitTable error - ${error}`, error)
    }
  }

  useEffect(() => {
    const disposer1 = autorun(() => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      ((_): void => {
        try {
          const currentTheme = store.PokerTables.pokerTableSettings.ofcTheme

          if (currentTheme) {
            const { frontCardType, backCardType } = currentTheme
            // Updating table and deal cards front and back
            blocks.cards?.current?.updateCards(backCardType, frontCardType)
          }
        } catch (err) {
          Logger.log('Update Cards ', err)
        }
      })(`${store.PokerTables.pokerTableSettings.currentTheme}`)
    })

    return (): void => {
      disposer1()
    }
  }, [])

  const handleMain = useCallback<(event: keyof AvailableEvent, params: any) => any>(
    (event, params): void => {
      Logger.log('OFC Frontend Event - ' + event + ' params - ', JSON.stringify(params))

      if (!table.initialized && ![OpenFaceEvents.TableInit, OpenFaceEvents.Reset].includes(event)) {
        return
      }

      const shiftSeats = (seatId: number): void => {
        if (seatId === undefined || seatId === null || seatId < 0) {
          return
        }
        table.setShiftSeats(SEAT_SHIFT_PROGRESS.IN_PROGRESS)

        // shifting seats
        points.shiftSeats(seatId)

        // refresh blocks positions
        blocks?.cards.current?.reposition()
        blocks?.players.current?.reposition()
        blocks?.winners.current?.reposition()
        blocks?.timings.current?.reposition()
        blocks?.dealer?.current?.setPosition(points.dealers[seatId][0])
        blocks?.rankMessages.current?.reposition()
        blocks?.chatBubble.current?.reposition()
        blocks?.emoji.current?.reposition()
        blocks?.fantasyBadges.current?.reposition()

        table.setShiftSeats(SEAT_SHIFT_PROGRESS.COMPLETED)
      }

      const resetTable = (hardReset = false): void => {
        // Reset Blocks
        blocks?.cards.current?.clean()
        blocks?.rankMessages.current?.getAll().forEach((status) => status.hide())
        blocks?.midHandRoyalties.current?.hide()
        blocks?.footer.current?.setVisibility(false, !hardReset)
        blocks?.cardsSwitch.current?.setVisibility(false)
        blocks?.timeExtra?.current?.hide(false)
        blocks?.cardTracker.current?.reset()
        blocks?.cardTrackerClient.current?.reset()
        blocks?.cardSelectButtons.current?.reset()
        table?.setIsFantasyHand(false)
        blocks?.fantasyBadges.current?.getAll()?.forEach(fantasyBadge => fantasyBadge?.hide())
        blocks?.cardTracker.current?.cardTrackerVisibility(false)
        blocks?.timings.current?.getAll()?.forEach(timing => timing.hide())
        blocks.button.current?.hideAllButtons()
        blocks.winners.current?.getAll()?.forEach(winner => winner.reset())

        if (hardReset) {
          blocks.players.current?.getAll()?.forEach(player => player.setVisibility(false))
          blocks.players.current?.getAll()?.forEach(player => player?.getSeat()?.setType?.(SeatType.None))
          blocks.dealer.current?.setVisibility(false, false)
          blocks.popupMessage.current?.hide()
          blocks.chatBubble.current?.getAll()?.forEach(bubble => bubble.hide())
          blocks.emoji.current?.getAll()?.forEach(emoji => emoji.reset())

          // Reset Game State
          table?.connector?.gameState?.resetGameState()
        } else {
          blocks.players.current?.getAll()?.forEach(player => player.getStatus()?.clean())
        }
      }

      if (!table.isAlive) return

      if (event === OpenFaceEvents.ShowHideBlocks) {
        blocks.showHideBlocks(params.show, params.animate)
      } else if (event === OpenFaceEvents.ShiftSeats) {
        const { currentUser } = params

        if (!currentUser) return

        const { seatId } = currentUser
        // setting current user state
        table?.connector?.gameState.setState({ userSeated: true, userSeatId: seatId, userInGame: true })
        !table.userSeated && table.setUserSeated(true)
        setPlayerSeatEmpty(true)
        shiftSeats(seatId)
      }

      else if (event === OpenFaceEvents.TableInit) {
        table.setInitialized(true)
        blocks?.details.current?.setData(params)
        if (params.fantasyGroupId) {
          table.setFantasyGroupId(params.fantasyGroupId)
        }
        if (params.gamePoints) {
          table.setPointValue(params.gamePoints)
        }
        if (params.coinType) {
          table.setCoinType(params.coinType)
        }
        PokerGameUtils.showOFCNotification(store, table.id, OFCNotificationType.OFC_TIP_GAME_TYPE, true)
        // show festivities animations whenever table opens
        if (store.AppStateStore?.showFestivities) {
          modals.festivities.current?.show()
        }
      }

      else if (event === OpenFaceEvents.Start) {
        if (params.isPlayerInGame) {
          if (!table.isActive) {
            const tableInfo = { id: table.id, lobbyId: table.lobbyId, gameId: table.gameId, numberOfSeats: table.numberOfSeats }
            PokerGameUtils.showOFCNotification(store, table.id, OFCNotificationType.GAME_STARTING, true, tableInfo)
          } else {
            const notificationType: OFCNotificationType = params.isSelfPlayerFantasy
              ? OFCNotificationType.OFC_TIP_RE_FANTASY
              : OFCNotificationType.OFC_TIP_ENTER_FANTASY
            PokerGameUtils.showOFCNotification(store, table.id, notificationType, true)
          }
        }
        // show festivities animation when hand starts
        if (store.AppStateStore?.showFestivities) {
          modals.festivities.current?.show()
        }
      }

      else if (event === OpenFaceEvents.Reset) {
        resetTable(params.hardReset)
        ReanimatedUtils.garbageCollection(params.hardReset)
      }

      else if (event === OpenFaceEvents.Dealer) {
        const dealer = points.dealers[params.seatId] || []
        const position = dealer[0]

        if (position) {
          blocks.dealer?.current?.setPosition(position)
          blocks.dealer?.current?.setVisibility(true, true)
        }
      }

      else if (event === OpenFaceEvents.PlayerTurn) {
        params.forEach((param) => {
          const point = points.players[param.seatId]
          const timing = blocks.timings?.current?.getByIndex(param.seatId)
          const timerRunning = timing?.timerRunning()

          /**
           * Description: {timerRunning} and {param.show} condition added in case of fantasy hand.
           * Here multiple timers are shown at once and handling resetting the timer of one user and not the other.
           */
          if (timerRunning && param.show && param.state === TIMER_STATE.TURN_TIMER) return

          if (timing && point) {
            if (param.show) {
              const selfTimer = table?.connector?.gameState.userSeatId === param?.seatId
              if (selfTimer) {
                vibrate()
                play('playerTurn').then(() => {})
              }
              if (param.isExtraTimer) {
                blocks.players.current?.getByIndex(param.seatId)?.getStatus()?.updateBadge(PlayerStatusType.ExtraTime)
              }
              const callback = (currentTime): void => {
                if (selfTimer) {
                  if (currentTime === 5) {
                    play('timeEnding', true).then(() => {})
                  }
                  sharedComponents?.tableTabs?.current?.setTabTimer(table.tableIndex, currentTime)
                  if (param.isExtraTimer) {
                    blocks.timeExtra?.current?.tick(currentTime)
                  }
                }
              }
              timing.show(param.duration, callback)
            } else {
              timing.hide()
              sharedComponents?.tableTabs?.current?.hideTabTimer(table.tableIndex)
            }
          }
        })
      }

      else if (event === OpenFaceEvents.Winner) {
        let playSound = false
        params.forEach((param) => {
          const point = points.players[param.seatId]
          const winner = blocks.winners?.current?.getByIndex(param.seatId)

          blocks.players.current?.getByIndex(param.seatId)?.getStatus()?.clean(false)
          if (winner && point) {
            if (!playSound && param.amount > 0) {
              playSound = true
            }
            const preFix = param.amount > 0 ? '+' : ''
            let formattedAmount = convertNumberToCommasKLC(param.amount, false, true, false)
            formattedAmount = `${preFix}${formattedAmount}`
            winner.show(true, formattedAmount, param.amount < 0)
          }
        })
        if (playSound) {
          play('chipDistributionOpponent')
        }
      }

      else if (event === OpenFaceEvents.Players) {
        params.forEach(async (user) => {
          const player = blocks.players?.current?.getByIndex(user.seatId)
          if (player) {
            player.setUsername(user?.name)
            player.setBalance(user?.currentBalance)
            player.setAvatar(user?.avatar)
            player.setVisibility(true)
            const aicMemberData = await store.AICStore.fetchOpponentAicMemberData(user.id)
            if (aicMemberData) {
              const { aicActiveMember, membershipExpiryDate, isPowerActive, powerUpEndTime } = aicMemberData
              table.c?.fireAnimationEvent(OpenFaceEvents.AicUpdatePlayerStatus, {
                userName: user?.name || '',
                userId: user?.id || '',
                isActiveAicMember: aicActiveMember,
                membershipExpiryDate,
                isPowerActive,
                powerUpEndTime,
                showPowerUpAnimation: false,
                powerUpAnimationEnded: true
              })
            }
          }
        })
      }

      else if (event === OpenFaceEvents.OFPStats) {
        const playerStatsUsers: Array<number> = params?.map((player: Player) => player.id)
        if (playerStatsUsers?.length) {
          const statsPeriod = Number(store.AppStaticConfigStore.myCareerConfig?.gameStatsConfig?.defaultPeriod || 7)
          PokerModalUserInfoUtils.getShotsOFPGameStats(playerStatsUsers, [table?.fantasyGroupId], statsPeriod)
        }
      }

      else if (event === OpenFaceEvents.Leave) {
        handleLeaveSeat(params?.seatId, params?.isSelfUserQuit)
      }

      else if (event === OpenFaceEvents.Quit) {
        handleExitTable(params?.seatId)
      }

      else if (event === OpenFaceEvents.Reserve) {
        const player = blocks.players?.current?.getByIndex(params.seatId)

        if (player) {
          if (params?.reserve === false) {
            const type = table.c.gameState.userSeated ? SeatType.Empty : SeatType.None
            player?.getSeat()?.setType?.(type)
          } else {
            player?.getSeat()?.setType?.(SeatType.Reserved)
          }
          player.setVisibility(false)
        }
      }

      else if (event === OpenFaceEvents.Board) {
        if (params?.length) {
          const currentTheme = store.PokerTables.pokerTableSettings.ofcTheme
          const { frontCardType, backCardType } = currentTheme

          const dealer = blocks?.dealer.current?.getPosition()
          blocks?.cards.current?.board(dealer, params, frontCardType, backCardType)
          blocks.cardTrackerClient.current?.updateSuitsBoard(params)

          /** For only one item in params, we are checking if it is current user or not
            otherwise we are resetting for all users */
          if (params.length > 1 || params[0].seatId === table?.connector?.gameState.userSeatId) {
            blocks?.cardSelectButtons.current?.reset()
          }
        }
      }

      else if (event === OpenFaceEvents.DealCards) {
        const currentTheme = store.PokerTables.pokerTableSettings.ofcTheme
        const { frontCardType, backCardType } = currentTheme
        const currentUser = params.find((param) => param.seatId === table?.connector?.gameState.userSeatId)
        if (currentUser && currentUser.isFantasy) {
          sortFantasyCards(currentUser.cards)
        }
        play('ofcDeal')
        const dealer = blocks?.dealer.current?.getPosition()
        blocks?.cards.current?.deal(dealer, params, frontCardType, backCardType)
        blocks.cardTrackerClient.current?.updateSuitsDeal(params)
      }

      else if (event === OpenFaceEvents.AicCheckPowerUpStatus) {
        if (!gameState || !store.AppStaticConfigStore?.aicConfig?.isAicEnabledForTable) {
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
          table.c.fireAnimationEvent(OpenFaceEvents.AicGetLatestStatus, aicStatusParams)
        }
      }

      else if (event === OpenFaceEvents.AicSelfPowerUp) {
        if (!store.AppStaticConfigStore?.aicConfig?.isAicEnabledForTable) return
        modals.aicPowerUp?.current?.show()
        play('aicSelfPowerUp').then(() => {})
      }

      else if (event === OpenFaceEvents.AicSelfPowerUpEnded) {
        if (!store.AppStaticConfigStore?.aicConfig?.isAicEnabledForTable) return
        table.c?.fireAnimationEvent(OpenFaceEvents.AicCheckPowerUpStatus, { showPowerUpAnimation: true, powerUpAnimationEnded: true })
      }

      else if (event === OpenFaceEvents.AicGetLatestStatus) {
        if (!store.AppStaticConfigStore?.aicConfig?.isAicEnabledForTable) {
          return
        }
        const eventParams: AicGetLatestStatus = params || {}
        if (eventParams?.seats?.length) {
          const statsUsers: StatsUsersInterface[] = eventParams.seats.map((user) => ({
            userId: user?.userId, seatId: user?.seatId
          }))
          table.getGameAICStatus(statsUsers, params.showPowerUpAnimation ?? false, params.powerUpAnimationEnded ?? false).then(() => {})
        }
      }

      else if (event === OpenFaceEvents.AicUpdateLatestStatus) {
        if (!gameState || !store.AppStaticConfigStore?.aicConfig?.isAicEnabledForTable) {
          return
        }
        if ((params.seatId === 0 || params.seatId)) {
          const player: GamePlayerRef | undefined = blocks.players?.current?.getByIndex(params.seatId)
          if (player) {
            const aicData = params.data as IAICMemberData || (undefined as unknown as IAICMemberData)
            player.setAICData(params.data as IAICMemberData)
            if (aicData?.isPowerActive && aicData?.isOpponent && aicData?.showPowerUpAnimation) {
              play('aicOpponentPowerUp')
            }
          }
        }
      }

      else if (event === OpenFaceEvents.Fantasy) {
        const fantasy = HAND_STRENGTH.reduce((previous, hand) => {
          if (params[hand]?.length > 0) {
            previous[hand] = params[hand]?.map((arr) => arr?.map((card: string) => table?.connector?.parseCard(card)))
          }
          return previous
        }, {})

        const activeHands = Object.keys(fantasy)
        blocks?.footer.current?.setVisibility(true, true)
        blocks?.footer.current?.setActiveHands(activeHands as HandStrength[])
        table?.connector?.gameState.setState({ fantasy })
        table.setIsFantasyHand(true)
      }

      // To be used if we need to shift cards in case of fantasy hand
      // else if (event === OpenFaceEvents.ChangePlayerPosition) {
      //   if (params.isFantasy) {
      //     points.changeBottomUserSeatsData(table.connector.gameState.userSeatId)
      //   } else {
      //     points.setDefaultBottomUserSeatsData(table.connector.gameState.userSeatId)
      //   }
      //   delay(10)
      //   blocks.cards.current.reposition()
      //   blocks.players.current.reposition()
      //   blocks.winners.current.reposition()
      //   blocks.timings.current.reposition()
      //   blocks.dealer?.current?.setPosition(points.dealers[table.connector.gameState.userSeatId][0])
      //   blocks.rankMessages.current.reposition()
      //   blocks.chatBubble.current.reposition()
      //   blocks.emoji.current.reposition()
      //   blocks.fantasyBadges.current.reposition()

      // }

      else if (event === OpenFaceEvents.SetUserAvatar) {
        if (table.userSeated && gameState?.userSeats) {
          const currentUser = gameState?.userSeats.find(seat => seat.seatId === gameState?.userSeatId)
          if (currentUser) currentUser.avatarId = params
          blocks.players?.current?.getByIndex(gameState?.userSeatId)?.setAvatar(params)
        }
      }

      else if (event === OpenFaceEvents.PlayerDisconnectStatus) {
        blocks.players.current?.getByIndex(params.seatId)?.getStatus()?.updateDisconnectStatus(params.type)
      }

      else if (event === OpenFaceEvents.PlayerSitoutStatus) {
        blocks.players.current?.getByIndex(params.seatId)?.getStatus()?.updateSitoutStatus(params.type)
        if (
          params.type === PlayerStatusType.None &&
          params.seatId === gameState?.userSeatId &&
          blocks.button.current?.getJoinBackButtonVisibility()
        ) {
          blocks.button.current?.setShowHideJoinBackButton(false)
        }
      }

      else if (event === OpenFaceEvents.PlayerBadgeStatus) {
        blocks.players.current?.getByIndex(params.seatId)?.getStatus()?.updateBadge(params.type)
      }

      else if (event === OpenFaceEvents.PlayerCellBadgeStatus) {
        blocks.players.current?.getByIndex(params.seatId)?.getStatus()?.updateCellBadge(params.type)
      }

      else if (event === OpenFaceEvents.ReadyButton) {
        blocks.button.current?.setShowHideReadyButton(params.show)
        if (params.show) {
          sharedComponents.tableTabs?.current?.setTabTimer(table.tableIndex, '!')
          table.setTableTabTimer(true)
          if (!table.isActive) {
            const tableInfo = { id: table.id, lobbyId: table.lobbyId, gameId: table.gameId, numberOfSeats: table.numberOfSeats }
            PokerGameUtils.showOFCNotification(store, table.id, OFCNotificationType.READY_BUTTON, true, tableInfo)
          }
        } else {
          PokerGameUtils.showOFCNotification(store, table.id, OFCNotificationType.READY_BUTTON, false)
          sharedComponents.tableTabs?.current?.hideTabTimer(table.tableIndex)
          table.setTableTabTimer(false)
        }
      }

      else if (event === OpenFaceEvents.ReturnedButton) {
        blocks.button.current?.setShowHideJoinBackButton(params.show)
      }

      else if (event === OpenFaceEvents.ConfirmButton) {
        blocks?.button.current?.setShowHideConfirmButton(params.show)
      }

      else if (event === OpenFaceEvents.WaitingList) {
        if (params.show) {
          modals.joinWaitingList?.current?.show(params)
        } else {
          modals.joinWaitingList?.current?.hide()
        }
      }

      else if (event === OpenFaceEvents.RankMessages) {
        params?.forEach((param) => {
          param.messages?.forEach((message, messageId) => {
            if (message) {
              blocks?.rankMessages.current?.getByIndex(param.seatId, messageId).show(message)
            } else {
              blocks?.rankMessages.current?.getByIndex(param.seatId, messageId).hide()
            }
          })
        })
      }

      else if (event === OpenFaceEvents.MidHandRoyalties) {
        blocks.midHandRoyalties.current?.show(params)
      }

      else if (event === OpenFaceEvents.ShowExtraTiming) {
        const { animate = true, availableExtraTime, show } = params
        if (show) {
          blocks?.timeExtra?.current?.show(animate, availableExtraTime)
        } else {
          blocks?.timeExtra?.current?.hide(animate)
        }
      }

      else if (event === OpenFaceEvents.TableConnect) {
        // blocks.timeExtra?.current.hide(false)
      }

      else if (event === OpenFaceEvents.ChatMessage) {
        const { userId } = store.AuthStore
        const { gameState } = table.c
        if (
          userId === params.chatMessage.userId ||
          (!store.PokerTables.isChatMuteAll && !(params.chatMessage.seatId === -1 && store.PokerTables.isSpectatorChatMuted))
        ) {
          gameState?.setState({ chatMessages: [params.chatMessage, ...(gameState.chatMessages || [])].slice(0, 20) })
          sharedComponents.chat?.current?.addMessage()
        }
      }

      else if (event === OpenFaceEvents.ChatBubble) {
        if (!store.PokerTables.isChatBubbleHidden && !store.PokerTables.isChatMuteAll && table?.connector?.gameState.userSeated) {
          const message = params.chatMessage.path ? `Voice Message ${params.chatMessage.voiceDuration}s` : params.chatMessage.message
          blocks.chatBubble?.current?.getByIndex(params.chatMessage.seatId)?.show(true, message)
        }
      }

      else if (event === OpenFaceEvents.ShowEmoji) {
        blocks.emoji?.current
          ?.getByIndex(params.emojiSeatId)
          ?.showEmoji(params.emojiId, params.emojiSeatId === table?.connector?.gameState?.userSeatId)
      }

      else if (event === OpenFaceEvents.ThrowObject) {
        blocks.emoji?.current?.getByIndex(params.fromSeatId)?.throwEmoji(params.toSeatId, params.objectId)
      }

      else if (event === OpenFaceEvents.ThrowObjectMessage) {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: `${params.message}`
        }, { translate: false, priority: ToasterPriority.HIGH })
      }

      else if (event === OpenFaceEvents.StartFantasy) {
        if (table.isActive && table?.connector?.gameState.userSeatId === params.seatIndex) {
          play('ofcFantasy')
          modals.startFantasy?.current?.show()
        }
      }

      else if (event === OpenFaceEvents.ShowFantasyBadge) {
        const { show, seatId, fantasyCount, isWin } = params
        if (show) {
          blocks.fantasyBadges.current?.getByIndex(seatId).show(fantasyCount, isWin)
        } else {
          blocks.fantasyBadges.current?.getByIndex(seatId).hide()
        }
      }

      else if (event === OpenFaceEvents.CardCounter) {
        blocks.cardTracker.current?.updateSuits(params)
      }

      else if (event === OpenFaceEvents.ShowCardCounter) {
        blocks.cardTracker.current?.cardTrackerVisibility(params.show)
      }

      else if (event === OpenFaceEvents.OpenBuyInModal) {
        if (params.show) {
          modals?.buyIn.current?.show(table?.connector?.gameState, params.seatIndex, true, table.tableIndex, params)
        } else {
          modals?.buyIn.current?.hide()
        }
      }

      else if (event === OpenFaceEvents.ShowSnackBar) {
        store.ToasterStore.showSnackbar({
          status: params.status,
          error: params.message
        }, { translate: true, priority: ToasterPriority.HIGH })
      }

      else if (event === OpenFaceEvents.BurstOutMessageShow) {
        const buyInAction = (): void => {
          modals.commonMessage.current?.hide()
          modals.buyIn.current?.show(gameState, gameState.userSeatId, false, 0, null, true)
        }
        const leaveSeatAction = (): void => {
          handleExitTable(params?.seatId)
        }

        params.gameTableMessagesDetails.buyInAction = buyInAction
        params.gameTableMessagesDetails.leaveSeatAction = leaveSeatAction
        modals.commonMessage.current?.show(params.gameTableMessagesDetails)
      }

      else if (event === OpenFaceEvents.ShowCardSwitch) {
        blocks.cardsSwitch.current?.setVisibility(params.show)
      }

      else if (event === OpenFaceEvents.ShowOFCMenu) {
        if (params.show) {
          sharedComponents.ofcMenu.current?.show()
        } else {
          sharedComponents.ofcMenu.current?.hide()
        }
      }

      else if (event === OpenFaceEvents.TableReInit) {
        table.setInitialized(false)
      }

      else if (event === OpenFaceEvents.ShowDelayedCardReveal) {
        if (params.show) {
          blocks.popupMessage.current?.show(translate('ofc.cardsRevealingShortly'), false)
        } else {
          blocks.popupMessage.current?.hide()
        }
      }

      else if (event === OpenFaceEvents.ShowOFCTip) {
        if (params.notificationType) {
          PokerGameUtils.showOFCNotification(store, table.id, params.notificationType, true)
        }
      }

      else if (event === OpenFaceEvents.ShowFoulHandConfirmation) {
        const confirmPress = (): void => {
          blocks.handleConfirmPress(true)
          modals.commonMessage.current?.hide()
        }
        const cancelPress = (): void => {
          modals.commonMessage.current?.hide()
        }

        const data = {
          buttons: [
            { label: 'Confirm', handler: confirmPress },
            { label: 'Cancel', handler: cancelPress }
          ],
          message: 'You have a foul hand. Are you sure, you want to continue?'
        }

        modals.commonMessage.current?.show(data)
      }

      else if (event === OpenFaceEvents.ShowInfo) {

        if (!params.show) {
          modals.info.current?.hide()
          return
        }

        const data: ModalInfoOFCInterface = InitialMessageData
        switch (params.infoType) {
          case 'maintenance' : {
            const hands = params.info.handRemaining ?? 0
            data.title = 'Maintenance update'
            data.message = `Server is going for maintenance after ${hands} hand${hands > 1 ? 's' : ''}`
            data.hideMessage = true
            data.time = 4000
            break
          }
          case 'table_closed' : {
            data.title = 'Table closed'
            data.message = 'OFP Games will be unavailable for the next 15-20 mins for server maintenance'
            break
          }
        }
        modals.info.current?.show(data)
      }

      else if (event === OpenFaceEvents.ResponsibleGamingError) {
        GameLobbyUtils.showRGModal({ errorCode: params.errorCode })
      }

    },
  [table]
  )

  return { handleMain }
}
