import { getImage, Lotties } from '@assets'
import { getFormattedPokerHandStrengthByString } from '@baazi-games/js-common-utils'
import { SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'

import {
  AppLogo,
  CustomFastText,
  CustomImage,
  CustomImageBackground,
  CustomImageSource,
  CustomLinearGradient,
  CustomLottieView,
  CustomLottieViewRef,
  CustomTouchableOpacity,
  ModalAnimation,
  ModalType,
  SwipeModal
} from '@components'
import { GAME_LIST_TYPE, GameVariants, LOBBY_TYPE } from '@constants'
import { useStores } from '@models'
import { convertNumberToCommasKLC, TOURNAMENT_TYPE_MAP } from '@services'
import { colors } from '@theme'
import { translate } from '@translate'
import {
  APP_REVIEW_MODULES,
  AppReview,
  AudioPlayer,
  generateBranchObjectLink,
  getGameListType,
  images,
  Logger,
  REDIRECTION_TYPE,
  SoundType,
  TRACK_EVENTS,
  trackEventCleverTap
} from '@utils'
import React, { ForwardedRef, forwardRef, JSX, memo, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { ImageStyle, View, ViewStyle } from 'react-native'
import Reanimated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import ViewShot from 'react-native-view-shot'
import { PokerGameUtils } from '../../poker-table-main/utils'
import { WinnerDataInterface, WinnerPopupType, WinnerTicket } from '../poker-modal-winner-popup/poker-modal-winner-popup.types.ts'
import { PokerModalWinnerPopupUtils } from '../poker-modal-winner-popup/poker-modal-winner-popup.utils.ts'
import { FooterButton, FooterButtonProps, HandStrengthWinner, MegaSplash, PotWinner, TourneyRankWinner } from './components'

import { styles } from './poker-modal-winner-popup-new.styles'
import { InitialWinnerDataNew, PokerModalWinnerPopupNewProps, PokerModalWinnerPopupNewRef } from './poker-modal-winner-popup-new.types'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'
import { useParentSattyListGraphQL } from '../../../home-tourney/use-tourney-list'
import { useNavigation } from '@react-navigation/core'

const NameGradient = memo(
  ({ style }: { style: ViewStyle }): JSX.Element => (
    <CustomLinearGradient
      colors={[colors.palette.grey466, colors.palette.greyBA1, colors.palette.grey466]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={[styles.GradientLine, style]}
    />
  )
)

const tourneyStatuses = ['ANNOUNCED', 'STARTING_NEXT', 'STARTING_LATER', 'STARTED', 'LATE_REG', 'FINISHED']

const getParentTourney = (data, tourneyId) => {
  const allTourneysLocal: TourneyType[] = []
  if (data?.listTournamentsV2?.tournamentList) {
    tourneyStatuses.forEach((tourneyStatus) => {
      if (data.listTournamentsV2.tournamentList[tourneyStatus]) {
        allTourneysLocal.push(...data.listTournamentsV2.tournamentList[tourneyStatus])
      }
    })

    const selfTourney: TourneyType | undefined = allTourneysLocal?.find((tourney: TourneyType) => tourney.tourneyId === tourneyId)

    let parent: TourneyType
    for (const tourney of allTourneysLocal) {
      if (selfTourney?.parentTournamentId === tourney.tourneyId) {
        tourney.playerCount = tourney.playerCount + (tourney.totalRebuyCount || 0) + (tourney.totalReentryCount || 0)
        tourney.lateRegEndTime = tourney.lateRegistrationEndTimeStamp || 0
        tourney.isFinalDay = !tourney.parentTournamentId && tourney.isMultiDay
        parent = tourney
        return parent
      }
    }
    return parent || {}
  }
}

const RankComponent = memo(({ winnerData }: { winnerData: WinnerDataInterface }): JSX.Element | null => {
  if (winnerData.winnerPopupType !== WinnerPopupType.TOURNAMENT_WINNER || !winnerData?.rank || !winnerData?.participants) return null
  return (
    <View style={styles.RankOuterContainer}>
      <CustomFastText style={styles.RankText}>{winnerData?.rank}</CustomFastText>
      <View style={styles.TotalEntriesContainer}>
        <CustomFastText style={styles.RankLabelText}>{'RANK'}</CustomFastText>
        <CustomFastText style={styles.EntriesText}>{`/${winnerData?.participants}`}</CustomFastText>
      </View>
    </View>
  )
})

const NameComponent = memo(({ winnerData }: { winnerData: WinnerDataInterface }): JSX.Element | null => {
  const store = useStores()
  const names: string[] = []
  if (winnerData?.winnerPopupType === WinnerPopupType.MEGA_SPLASH) {
    winnerData.winnerInfo?.forEach((winner) => {
      if (winner.isSplashPotWinner && winner.userName) {
        names.push(String(winner.userName || '').toUpperCase())
      }
    })
  } else {
    const { userNickname } = store.AuthStore
    names.push((userNickname || '').toUpperCase())
  }

  if (!names.length) {
    return null
  }

  return (
    <View style={styles.NameContainer}>
      <NameGradient style={styles.GradientLineTop} />
      <CustomLinearGradient colors={[colors.palette.transparent, colors.palette.black75, colors.palette.transparent]} style={styles.GradientNameBG} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} />
      <CustomImage source={getImage('star_line_silver')} style={[styles.NameStar, styles.NameStarInverse]} />
      <CustomFastText style={styles.NameText} numberOfLines={1}>{names.join(', ')}</CustomFastText>
      <CustomImage source={getImage('star_line_silver')} style={styles.NameStar} />
      <NameGradient style={styles.GradientLineBottom} />
    </View>
  )
})

const PopupText = memo(({ winnerData }: { winnerData: WinnerDataInterface }): JSX.Element | null => {
  let text: string = ''

  if (winnerData.winnerPopupType === WinnerPopupType.MEGA_SPLASH) {
    text = 'MEGA SPLASH WINNER'
  } else if (winnerData.winnerPopupType === WinnerPopupType.BIG_POT) {
    text = 'Congratulations You Won'
  } else if (winnerData.winnerPopupType === WinnerPopupType.BIG_HAND_STRENGTH) {
    text = 'Congratulations You Hit'
  }
  if (!text) {
    return null
  }

  return (
    <View style={styles.PopupTextContainer}>
      <CustomFastText style={styles.PopupText}>{text.toUpperCase()}</CustomFastText>
    </View>
  )
})

const FooterTextComponent = memo(({ winnerData }: { winnerData: WinnerDataInterface }): JSX.Element | null => {
  let text: string = ''
  if (winnerData?.winnerPopupType === WinnerPopupType.TOURNAMENT_WINNER) {
    text = winnerData.tournamentName
  } else if (winnerData?.winnerPopupType === WinnerPopupType.BIG_POT) {
    text = 'You just made it look so easy, what a player!'
  } else if (winnerData?.winnerPopupType === WinnerPopupType.BIG_HAND_STRENGTH && winnerData.message) {
    text = winnerData.message
  }

  if (!text) {
    return null
  }

  return (
    <View style={styles.FooterTextContainer}>
      <CustomFastText numberOfLines={3} style={styles.FooterText}>{text}</CustomFastText>
    </View>
  )
})

const ReanimatedViewShot = Reanimated.createAnimatedComponent(ViewShot)

export const PokerModalWinnerPopupNew = forwardRef((props: PokerModalWinnerPopupNewProps, ref: ForwardedRef<PokerModalWinnerPopupNewRef>) => {
  const { table } = props
  const store = useStores()

  const winnerModalRef = useRef<SwipeModalRef>(null)

  // references for lottie components
  const viewShotRef = useRef(null)
  const sparklesRef = useRef<CustomLottieViewRef>(null)

  const [winnerData, setWinnerData] = useState<WinnerDataInterface>(InitialWinnerDataNew)
  const [isSharing, setIsSharing] = useState<boolean>(false)
  const sharing = useSharedValue<number>(0)

  const { winnerPopupSharingMessages, tournamentPrizePools } = store.AppStaticConfigStore.gameTableConfig

  const onGraphQLQueryError = useRef(() => {
    Logger.error('WinnerPopupNew::onGraphQLQueryError', new Error('Error in fetching tourney listing from tourney details'))
  }).current
  const tourneyLobby = (table as PokerTableViewNew).getTourneyLobby()
  const { parentTourney, fetchParentSattyData } = useParentSattyListGraphQL(table.tourneyId, tourneyLobby, onGraphQLQueryError)
  const navigation = useNavigation()

  const logoContainerStyle = useAnimatedStyle(() => ({
    opacity: sharing.value
  }))

  const shareViewStyle = useAnimatedStyle(() => ({
    backgroundColor: sharing.value === 0 ? colors.palette.transparent : colors.palette.black00
  }))

  const onModalHide = useRef(() => {
    if (winnerData.winnerPopupType === WinnerPopupType.BIG_POT) {
      AppReview.reviewApp(APP_REVIEW_MODULES.CASH_GAME_BIG_POT_WINNER)
    } else if (winnerData.winnerPopupType === WinnerPopupType.BIG_HAND_STRENGTH) {
      AppReview.reviewApp(APP_REVIEW_MODULES.CASH_GAME_BIG_RANK_WINNER)
    } else if (winnerData.winnerPopupType === WinnerPopupType.TOURNAMENT_WINNER) {
      if ((winnerData.winAmount && winnerData.winAmount > 0) || (winnerData.isChildTournament && winnerData.ticket)) {
        AppReview.reviewApp(APP_REVIEW_MODULES.TOURNAMENT_WINNER)
      }
    }
    setWinnerData(InitialWinnerDataNew)
    setIsSharing(false)
    sharing.value = 0
  }).current

  const getTrackEventName = useRef((winnerPopupType: string, isFree: boolean = false, isSng: boolean = false) => {
    if (isFree) {
      return TRACK_EVENTS.WINNER_POP_UP_FREEROLL
    } else if (isSng) {
      return TRACK_EVENTS.WINNER_POP_UP_SNG
    }

    switch (winnerPopupType) {
      case WinnerPopupType.BIG_HAND_STRENGTH:
        return TRACK_EVENTS.WINNER_HAND_STRENGTH_POPUP
      case WinnerPopupType.BIG_POT:
        return TRACK_EVENTS.WINNER_BIG_POT_POPUP
      case WinnerPopupType.TOURNAMENT_WINNER:
      case WinnerPopupType.TOURNAMENT_BUST_OUT:
        return TRACK_EVENTS.WINNER_POP_UP_TOURNAMENT
      case WinnerPopupType.BOUNTY_WIN:
        return TRACK_EVENTS.WINNER_POP_UP_TOURNAMENT_BOUNTY
      case WinnerPopupType.MEGA_SPLASH:
        return TRACK_EVENTS.STP_WINNER_POP_CLICKED
      default:
        return ''
    }
  }).current

  const hide = useCallback(() => {
    if (winnerData.winnerPopupType !== WinnerPopupType.NONE) {
      const gameState = table?.c?.gameState
      trackEventCleverTap(
        getTrackEventName(winnerData.winnerPopupType, gameState?.isFreeRollTourney, gameState?.isSng),
        store.AuthStore,
        {
          action: 'closed'
        }
      )
    }

    winnerModalRef.current?.hide()
  }, [winnerData])

  const play = useCallback((sound: SoundType) => {
    try {
      if (table.isAudible && !store.isAppMinimized) {
        AudioPlayer.playSound(sound, true)
      }
    } catch (err) {
      Logger.error(`Cannot play sound: ${sound}`, err)
    }
  }, [table, store.isAppMinimized])

  const show = useCallback( async (data: WinnerDataInterface) => {
    try {
      if (data?.isChildTournament && data?.ticketId) {
        let parentTourneyCustom: TourneyType | undefined = parentTourney
        if (!parentTourney) {
          const response = await fetchParentSattyData()
          parentTourneyCustom = response?.data?.listLinkedTournaments?.parent
        }
        const parentServerUrl = parentTourneyCustom && parentTourneyCustom.serverUrl ? parentTourneyCustom?.serverUrl.split(';')[0] : ''
        // Connect parent tournament's comm server in case satty and parent are on diff servers
        if (parentServerUrl && parentServerUrl !== table.tourneyInfo?.serverUrl) {
          const { zone, useSSL } = store.AppStateStore.ngeEnvironmentTourney ?? {}
          store.AuthStore?.joinTourneyCommunicationServer(parentServerUrl, zone, useSSL)
        }

        const ticketWon: WinnerTicket = { ...parentTourneyCustom, isNGE: true }
        ticketWon.name = parentTourneyCustom?.tourneyShortName || parentTourneyCustom?.tourneyName || 'Parent Tournament'
        ticketWon.date = parentTourneyCustom?.startTime
        ticketWon.serverUrl = parentServerUrl
        data.ticket = ticketWon
      }
    } catch (e) {
      Logger.error('WinnerPopupNew::showWinnerPopup', e)
    }

    setWinnerData({
      ...data,
      handStrength: getFormattedPokerHandStrengthByString(String(data?.handStrength || '')).handStrength
    })
  }, [table, parentTourney])

  useEffect(() => {
    const { winnerPopupType, winAmount, ticket, bounty } = winnerData

    const popupExists = winnerPopupType !== WinnerPopupType.NONE
    const isHandStrengthWinner = winnerPopupType === WinnerPopupType.BIG_HAND_STRENGTH
    const isBigPotWinner = winnerPopupType === WinnerPopupType.BIG_POT
    const isMegaSplash = winnerPopupType === WinnerPopupType.MEGA_SPLASH

    if (popupExists) {
      winnerModalRef?.current?.show()
      if (isMegaSplash || isHandStrengthWinner || isBigPotWinner || winAmount || bounty || ticket) {
        play('bigWinnerPopup')
        sparklesRef?.current?.play()
      }
    }
  }, [play, winnerData])

  const getDownloadUrl = useRef(async (referralCode = '') => {
    const referLinkTitle = translate('inviteAndEarn.referLinkTitle')
    const referLinkDescription = translate('inviteAndEarn.referLinkDescription')
    const referShareCustomMetadata = {
      redirection_type: REDIRECTION_TYPE.SCREEN,
      redirection_url: 'GuestLoginMobileNumber',
      sign_up_code: referralCode
    }

    const downloadData = await generateBranchObjectLink(
      referLinkTitle,
      referLinkDescription,
      referShareCustomMetadata,
      translate('inviteAndEarn.branchShareReferFeature'),
      translate('inviteAndEarn.branchShareReferGenericChannel'),
      translate('inviteAndEarn.branchShareReferCampaign'),
      translate('inviteAndEarn.branchShareReferDesktopUrl')
    )

    return downloadData.url
  }).current

  const onShare = useCallback(async () => {
    const {
      winAmount,
      ticket,
      isChildTournament,
      winnerPopupType,
      handStrength,
      potAmount = 0,
      smallBlind,
      bigBlind = 1,
      gameId
    } = winnerData

    const gameState = table?.c?.gameState
    const eventName = getTrackEventName(winnerPopupType, gameState?.isFreeRollTourney, gameState?.isSng)
    let message = ''
    let eventData = {}

    setIsSharing(true)
    sharing.value = 1
    const referralCode = await store.ReferralStore.fetchReferralCode()
    const downloadUrl = referralCode ? await getDownloadUrl(referralCode.referralCode) : 'NA'

    if (WinnerPopupType.BIG_HAND_STRENGTH === winnerPopupType) {
      message = winnerPopupSharingMessages?.big_hand_strength
        ?.replace?.('__HAND_STRENGTH__', handStrength || '')
        ?.replace?.('__POT_SIZE__', `₹${convertNumberToCommasKLC(potAmount, false, true)}`)
        ?.replace?.('__DOWNLOAD_LINK__', downloadUrl)
    } else if (WinnerPopupType.BIG_POT === winnerPopupType) {
      message = winnerPopupSharingMessages?.big_pot
        ?.replace?.(
          '__POT_SIZE__',
          `${PokerGameUtils.getFormattedGameBalance(potAmount, bigBlind, true, true)} (₹${convertNumberToCommasKLC(potAmount, false, true)})`
        )
        ?.replace?.('__STAKE__GAME_TYPE__', `${smallBlind}/${bigBlind} ${gameId ? `(${GameVariants[gameId].toUpperCase()})` : ''}`)
        ?.replace?.('__DOWNLOAD_LINK__', downloadUrl)
    } else if (WinnerPopupType.MEGA_SPLASH === winnerPopupType) {
      eventData = {
        list_type: getGameListType(gameState),
        game_type: GameVariants[table?.gameId] || null,
        big_blind: gameState?.gameBigBlind
      }
      message = winnerPopupSharingMessages?.mega_splash?.replace?.('__DOWNLOAD_LINK__', downloadUrl)
    } else if (gameState?.isSng) {
      if (winAmount)
        message = translate('tourneyWinnerMessages.sngInTheMoney')
          .replace('__AMOUNT__', `${convertNumberToCommasKLC(winAmount)}`)
          .replace('__DOWNLOAD_LINK__', downloadUrl)
      else message = translate('tourneyWinnerMessages.sngOutOfMoney').replace('__DOWNLOAD_LINK__', downloadUrl)
    } else if (isChildTournament) {
      // Satellite or Qualifier tournament
      if (ticket)
        message = translate('tourneyWinnerMessages.satelliteWinner')
          .replace('__PRIZE_POOL__', String(tournamentPrizePools?.regular_tournament || ''))
          .replace('__DOWNLOAD_LINK__', downloadUrl)
      else
        message = translate('tourneyWinnerMessages.satellitePlayer')
          .replace('__PRIZE_POOL__', String(tournamentPrizePools?.regular_tournament || ''))
          .replace('__DOWNLOAD_LINK__', downloadUrl)
    } else if (gameState?.isFreeRollTourney) {
      if (winAmount)
        message = translate('tourneyWinnerMessages.freerollWinner')
          .replace('__AMOUNT__', `${convertNumberToCommasKLC(winAmount)}`)
          .replace('__DOWNLOAD_LINK__', downloadUrl)
      else
        message = translate('tourneyWinnerMessages.freerollPlayer')
          .replace('__PRIZE_POOL__', String(tournamentPrizePools?.freeroll || ''))
          .replace('__DOWNLOAD_LINK__', downloadUrl)
    } else if (!gameState?.isFreeRollTourney) {
      if (winAmount)
        message = translate('tourneyWinnerMessages.tourneyWinner')
          .replace('__AMOUNT__', `${convertNumberToCommasKLC(winAmount)}`)
          .replace('__PRIZE_POOL__', String(tournamentPrizePools?.regular_tournament || ''))
          .replace('__DOWNLOAD_LINK__', downloadUrl)
      else
        message = translate('tourneyWinnerMessages.tourneyPlayer')
          .replace('__PRIZE_POOL__', String(tournamentPrizePools?.regular_tournament || ''))
          .replace('__DOWNLOAD_LINK__', downloadUrl)
    }

    await PokerModalWinnerPopupUtils.share(message, viewShotRef, 'PokerBaazi-Winner', eventName, eventData)
    setIsSharing(false)
    sharing.value = 0
  }, [winnerData, table, winnerPopupSharingMessages, tournamentPrizePools])

  const onDownload = useCallback(async () => {
    sharing.value = 1
    const gameState = table?.c?.gameState
    const eventName = getTrackEventName(winnerData.winnerPopupType, gameState?.isFreeRollTourney, gameState?.isSng)

    let eventData = {}
    if (winnerData.winnerPopupType === WinnerPopupType.MEGA_SPLASH) {
      eventData = {
        list_type: getGameListType(gameState),
        game_type: GameVariants[table?.gameId] || null,
        big_blind: gameState?.gameBigBlind
      }
    }

    await PokerModalWinnerPopupUtils.download(viewShotRef, 'PokerBaazi-Winner', eventName, eventData)
    sharing.value = 0
  }, [winnerData.winnerPopupType])

  const navigateToTournament = (tourney) => {
    navigation.navigate('HomeTourneyDetails', { tourney: {
      ...tourney,
      lobbyId: LOBBY_TYPE.TOURNEY,
      listType: GAME_LIST_TYPE.TOURNAMENT
    } })
  }

  const WinnerPopup = useCallback(() => {
    const { handStrength, message, potAmount, winnerPopupType } = winnerData

    if (handStrength && message && winnerPopupType === WinnerPopupType.BIG_HAND_STRENGTH) {
      return <HandStrengthWinner winnerData={winnerData} />
    } else if (potAmount && winnerPopupType === WinnerPopupType.BIG_POT) {
      return <PotWinner winnerData={winnerData} />
    } else if (winnerPopupType === WinnerPopupType.TOURNAMENT_WINNER) {
      return <TourneyRankWinner winnerData={winnerData} onPress={navigateToTournament} />
    } else if (winnerPopupType === WinnerPopupType.MEGA_SPLASH) {
      return <MegaSplash winnerData={winnerData} />
    }

    return null
  }, [winnerData])

  const POPUP_IMAGE = useMemo(() => {
    const result: { imageSource: CustomImageSource | null; trophyImage: CustomImageSource | null; imageStyle: ImageStyle } = {
      imageSource: null,
      trophyImage: null,
      imageStyle: {} as ImageStyle
    }
    if (winnerData.winnerPopupType === WinnerPopupType.TOURNAMENT_WINNER) {
      result.imageStyle = styles.TournamentWinnerPopup
      if (winnerData.winAmount || winnerData.bounty || winnerData.ticket) {
        const isTicket = winnerData.ticket || winnerData.isChildTournament
        const isBubble = winnerData.isPlayerBubbleProtected
        const isPSL = winnerData?.tournamentType === TOURNAMENT_TYPE_MAP.PSL_FREEZEOUT

        if (isPSL) {
          result.imageSource = getImage('winner_congrats_won_gold')
          result.trophyImage = getImage('psl_winner_trophy')
        } else if (isBubble) {
          result.imageSource = getImage('winner_bubble_refunded')
          result.trophyImage = getImage('winner_bubble')
        } else if (winnerData.rank === 1) {
          result.imageSource = getImage('winner_congrats_won_gold')
          result.trophyImage = isTicket ? getImage('winner_ticket_gold') : getImage('winner_trophy_gold')
        } else if (winnerData.rank === 2) {
          result.imageSource = getImage('winner_congrats_won_silver')
          result.trophyImage = isTicket ? getImage('winner_ticket_silver') : getImage('winner_trophy_silver')
        } else if (winnerData.rank === 3) {
          result.imageSource = getImage('winner_congrats_won_bronze')
          result.trophyImage = isTicket ? getImage('winner_ticket_bronze') : getImage('winner_trophy_bronze')
        } else {
          result.imageSource = getImage('winner_congrats_won_blue')
          result.trophyImage = isTicket ? getImage('winner_ticket_others') : getImage('winner_money_bag')
        }
      } else {
        result.imageSource = getImage('winner_congrats_won_grey')
      }
    } else if (winnerData.winnerPopupType === WinnerPopupType.MEGA_SPLASH) {
      result.imageSource = getImage('winner_congrats_won_gold_big')
      result.trophyImage = getImage('winner_trophy_mega_splash')
      result.imageStyle = styles.CashPopup
    } else if (winnerData.winnerPopupType === WinnerPopupType.BIG_POT) {
      result.imageSource = getImage('winner_congrats_won_gold_big')
      result.trophyImage = getImage('winner_trophy_big_pot')
      result.imageStyle = styles.CashPopup
    } else if (winnerData.winnerPopupType === WinnerPopupType.BIG_HAND_STRENGTH) {
      result.imageSource = getImage('winner_congrats_won_gold_big')
      result.trophyImage = getImage('winner_trophy_big_rank')
      result.imageStyle = styles.CashPopup
    }
    return result
  }, [winnerData])

  const primaryButton: FooterButtonProps = useMemo(
    () =>
      ({
        onPress: onDownload,
        text: 'Save',
        iconImage: images.image_winner_save_to_gallery
      }) as FooterButtonProps,
    [onDownload]
  )

  const secondaryButton: FooterButtonProps = useMemo(
    () =>
      ({
        onPress: isSharing ? undefined : onShare,
        text: isSharing ? 'Sharing...' : 'Share',
        iconImage: images.image_winner_share,
        containerStyle: styles.ShareButton,
        linearGradientColors: [colors.palette.green2CB, colors.palette.green0A6]
      }) as FooterButtonProps,
    [isSharing, onShare]
  )

  useImperativeHandle(ref, () => ({ show, hide }))

  const isBigPotWinner = winnerData.winnerPopupType === WinnerPopupType.BIG_POT
  const isHandStrengthWinner = winnerData.winnerPopupType === WinnerPopupType.BIG_HAND_STRENGTH
  const isTournamentPopup = winnerData.winnerPopupType === WinnerPopupType.TOURNAMENT_WINNER
  const isMegaSplash = winnerData.winnerPopupType === WinnerPopupType.MEGA_SPLASH

  if (winnerData.winnerPopupType === WinnerPopupType.NONE) {
    return null
  }

  return (
    <SwipeModal
      tag={'PokerModalWinnerPopup'}
      ref={winnerModalRef}
      showHeader={false}
      onBackdropPress={hide}
      backdropColor={colors.palette.blackT80}
      modalStyle={styles.Modal}
      containerStyle={styles.ModalContainer}
      inOutAnimation={ModalAnimation.FADE}
      modalType={ModalType.REANIMATED}
      onModalHide={onModalHide}
    >
      <CustomTouchableOpacity onPress={hide} activeOpacity={1}>
        {(
          (isTournamentPopup && (winnerData.winAmount || winnerData.bounty || winnerData.ticket)) ||
            isBigPotWinner || isHandStrengthWinner
        ) && (
          <View pointerEvents="none" style={styles.TourneyCelebrationContainer}>
            <CustomLottieView
              ref={sparklesRef}
              onAnimationLoaded={() => sparklesRef?.current?.play()}
              style={styles.TourneyCelebration}
              source={Lotties.WinnerPopupTCeleb}
              autoPlay={false}
              loop={false}
            />
          </View>
        )}
        {isMegaSplash && (
          <View pointerEvents="none" style={[styles.TourneyCelebrationContainer, styles.SplashCelebrationContainer]}>
            <CustomLottieView
              ref={sparklesRef}
              onAnimationLoaded={() => sparklesRef?.current?.play()}
              style={styles.TourneyCelebration}
              source={Lotties.SplashPotWinnerPopup}
              autoPlay={false}
              loop={false}
            />
          </View>
        )}
        <ReanimatedViewShot ref={viewShotRef} style={[styles.ShareView, shareViewStyle]}>
          <AppLogo animated={true} showSubTitle={false} containerStyle={[styles.AppLogoContainerStyle, logoContainerStyle]} logoStyle={styles.AppLogoStyle} />
          <RankComponent winnerData={winnerData} />
          {POPUP_IMAGE.trophyImage ? <CustomImage source={POPUP_IMAGE.trophyImage} style={styles.TrophyImage} /> : null}
          <NameComponent winnerData={winnerData} />
          <CustomImageBackground
            style={[styles.CongratulationsPopup, POPUP_IMAGE.imageStyle]}
            source={POPUP_IMAGE.imageSource}
            contentFit={'contain'}
          >
            <PopupText winnerData={winnerData} />
            <WinnerPopup />
          </CustomImageBackground>
          <FooterTextComponent winnerData={winnerData} />
        </ReanimatedViewShot>
        <View style={styles.ActionButtons}>
          <FooterButton {...primaryButton} />
          <FooterButton {...secondaryButton} />
        </View>
      </CustomTouchableOpacity>
    </SwipeModal>
  )
})

PokerModalWinnerPopupNew.displayName = 'PokerModalWinnerNewPopup'
