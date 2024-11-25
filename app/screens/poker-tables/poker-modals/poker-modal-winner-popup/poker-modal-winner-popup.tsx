import { getImage, Lotties } from '@assets'
import { getFormattedPokerHandStrengthByString } from '@baazi-games/js-common-utils'
import { SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'

import {
  CustomImage,
  CustomLottieView,
  CustomLottieViewRef,
  CustomTouchableOpacity,
  ModalAnimation,
  ModalType,
  SwipeModal
} from '@components'
import { config } from '@config'
import { GameVariants } from '@constants'
import { useStores } from '@models'
import { convertNumberToCommasKLC } from '@services'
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
import React, { ForwardedRef, forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import ViewShot from 'react-native-view-shot'
import { PokerGameUtils } from '../../poker-table-main/utils'
import { FooterButton, HandStrengthWinner, MegaSplash, PotWinner, TourneyBounty, TourneyBustOut, TourneyRankWinner } from './components'

import { styles } from './poker-modal-winner-popup.styles'
import {
  InitialWinnerData,
  PokerModalWinnerPopupProps,
  PokerModalWinnerPopupRef,
  WinnerDataInterface,
  WinnerPopupType
} from './poker-modal-winner-popup.types'
import { PokerModalWinnerPopupUtils } from './poker-modal-winner-popup.utils'

export const topRanks = [1, 2, 3]

export const PokerModalWinnerPopup = forwardRef((props: PokerModalWinnerPopupProps, ref: ForwardedRef<PokerModalWinnerPopupRef>) => {
  const { table } = props
  const store = useStores()

  const winnerModalRef = useRef<SwipeModalRef>(null)

  // references for lottie components
  const viewShotRef = useRef(null)
  const trophyRef = useRef<CustomLottieViewRef>(null)
  const chipRef = useRef<CustomLottieViewRef>(null)
  const tourneyRankRef = useRef<CustomLottieViewRef>(null)
  const sparklesRef = useRef<CustomLottieViewRef>(null)

  const [winnerData, setWinnerData] = useState<WinnerDataInterface>(InitialWinnerData)
  const [isSharing, setIsSharing] = useState<boolean>(false)

  const { avatarImage, userNickname, activeAvatar, avatarExternalImage = '' } = store.AuthStore
  const { winnerPopupSharingMessages, tournamentPrizePools } = store.AppStaticConfigStore.gameTableConfig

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
    setWinnerData(InitialWinnerData)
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
      trackEventCleverTap(getTrackEventName(winnerData.winnerPopupType, gameState?.isFreeRollTourney, gameState?.isSng),
        store.AuthStore, {
          action: 'closed'
        }
      )
    }

    winnerModalRef.current?.hide()
  }, [winnerData])

  const play = useCallback(async (sound: SoundType) => {
    try {
      if (table.isAudible && !store.isAppMinimized && config.ENABLE_AUDIO)
        await AudioPlayer.playSound(sound, true)
    } catch (err) {
      Logger.error(`Cannot play sound: ${sound}`, err)
    }
  }, [table, store.isAppMinimized])

  const show = useRef((data: WinnerDataInterface) => {
    setWinnerData({
      ...data,
      handStrength: getFormattedPokerHandStrengthByString(String(data?.handStrength || '')).handStrength
    })
  }).current

  useEffect(() => {
    const { winnerPopupType, winAmount, ticket } = winnerData

    const popupExists = winnerPopupType !== WinnerPopupType.NONE
    const isTournament = WinnerPopupType.TOURNAMENT_WINNER === winnerPopupType
    const isHandStrengthWinner = winnerPopupType === WinnerPopupType.BIG_HAND_STRENGTH
    const isBigPotWinner = winnerPopupType === WinnerPopupType.BIG_POT
    const isMegaSplash = winnerPopupType === WinnerPopupType.MEGA_SPLASH

    if (popupExists) {
      winnerModalRef?.current?.show()

      if (isHandStrengthWinner) trophyRef?.current?.play()
      if (isBigPotWinner) chipRef?.current?.play()
      if (isTournament) tourneyRankRef?.current?.play()

      if (isMegaSplash || isHandStrengthWinner || isBigPotWinner || winAmount || ticket) {
        play('bigWinnerPopup')
        sparklesRef?.current?.play()
      }
    }
  }, [winnerData])

  const getDownloadUrl = useRef(async (referralCode = '') => {
    const referLinkTitle = translate('inviteAndEarn.referLinkTitle')
    const referLinkDescription = translate('inviteAndEarn.referLinkDescription')
    const referShareCustomMetadata = {
      'redirection_type': REDIRECTION_TYPE.SCREEN,
      'redirection_url': 'GuestLoginMobileNumber',
      'sign_up_code': referralCode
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
    const { winAmount, ticket, isChildTournament, winnerPopupType, handStrength, potAmount = 0, smallBlind, bigBlind = 1, gameId } = winnerData

    const gameState = table?.c?.gameState
    const eventName = getTrackEventName(winnerPopupType, gameState?.isFreeRollTourney, gameState?.isSng)
    let message = ''
    let eventData = {}

    setIsSharing(true)
    const referralCode = await store.ReferralStore.fetchReferralCode()
    const downloadUrl = referralCode ? await getDownloadUrl(referralCode.referralCode) : 'NA'

    if (WinnerPopupType.BIG_HAND_STRENGTH === winnerPopupType) {
      message = winnerPopupSharingMessages?.big_hand_strength?.replace?.('__HAND_STRENGTH__', handStrength || '')?.replace?.('__POT_SIZE__', `₹${convertNumberToCommasKLC(potAmount, false, true)}`)?.replace?.('__DOWNLOAD_LINK__', downloadUrl)
    } else if (WinnerPopupType.BIG_POT === winnerPopupType) {
      message = winnerPopupSharingMessages?.big_pot?.replace?.('__POT_SIZE__', `${PokerGameUtils.getFormattedGameBalance(potAmount, bigBlind, true, true)} (₹${convertNumberToCommasKLC(potAmount, false, true)})`)?.replace?.('__STAKE__GAME_TYPE__', `${smallBlind}/${bigBlind} ${gameId ? `(${GameVariants[gameId].toUpperCase()})` : ''}`)?.replace?.('__DOWNLOAD_LINK__', downloadUrl)
    } else if (WinnerPopupType.MEGA_SPLASH === winnerPopupType) {
      eventData = {
        list_type: getGameListType(gameState),
        game_type: GameVariants[table?.gameId] || null,
        big_blind: gameState?.gameBigBlind
      }
      message = winnerPopupSharingMessages?.mega_splash?.replace?.('__DOWNLOAD_LINK__', downloadUrl)
    } else if (gameState?.isSng) {
      if (winAmount) message = translate('tourneyWinnerMessages.sngInTheMoney').replace('__AMOUNT__', `${convertNumberToCommasKLC(winAmount)}`).replace('__DOWNLOAD_LINK__', downloadUrl)
      else message = translate('tourneyWinnerMessages.sngOutOfMoney').replace('__DOWNLOAD_LINK__', downloadUrl)
    } else if (isChildTournament) { // Satellite or Qualifier tournament
      if (ticket) message = translate('tourneyWinnerMessages.satelliteWinner').replace('__PRIZE_POOL__', String(tournamentPrizePools?.regular_tournament || '')).replace('__DOWNLOAD_LINK__', downloadUrl)
      else message = translate('tourneyWinnerMessages.satellitePlayer').replace('__PRIZE_POOL__', String(tournamentPrizePools?.regular_tournament || '')).replace('__DOWNLOAD_LINK__', downloadUrl)
    } else if (gameState?.isFreeRollTourney) {
      if (winAmount) message = translate('tourneyWinnerMessages.freerollWinner').replace('__AMOUNT__', `${convertNumberToCommasKLC(winAmount)}`).replace('__DOWNLOAD_LINK__', downloadUrl)
      else message = translate('tourneyWinnerMessages.freerollPlayer').replace('__PRIZE_POOL__', String(tournamentPrizePools?.freeroll || '')).replace('__DOWNLOAD_LINK__', downloadUrl)
    } else if (!gameState?.isFreeRollTourney) {
      if (winAmount) message = translate('tourneyWinnerMessages.tourneyWinner').replace('__AMOUNT__', `${convertNumberToCommasKLC(winAmount)}`).replace('__PRIZE_POOL__', String(tournamentPrizePools?.regular_tournament || '')).replace('__DOWNLOAD_LINK__', downloadUrl)
      else message = translate('tourneyWinnerMessages.tourneyPlayer').replace('__PRIZE_POOL__', String(tournamentPrizePools?.regular_tournament || '')).replace('__DOWNLOAD_LINK__', downloadUrl)
    }

    await PokerModalWinnerPopupUtils.share(message, viewShotRef, 'PokerBaazi-Winner', eventName, eventData)
    setIsSharing(false)
  }, [winnerData, table, winnerPopupSharingMessages, tournamentPrizePools])

  const onDownload = useCallback(async () => {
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
  }, [winnerData])

  const WinnerPopup = useCallback(() => {
    const { handStrength, message, potAmount, winnerPopupType, bounty = 0, participants = 0 } = winnerData

    if (handStrength && message && winnerPopupType === WinnerPopupType.BIG_HAND_STRENGTH) {
      return <HandStrengthWinner lottieRef={trophyRef} userNickname={userNickname} avatarImage={avatarImage} activeAvatar={activeAvatar} avatarExternalImage={avatarExternalImage || ''} winnerData={winnerData} />
    } else if (potAmount && winnerPopupType === WinnerPopupType.BIG_POT) {
      return <PotWinner lottieRef={chipRef} userNickname={userNickname} avatarImage={avatarImage} activeAvatar={activeAvatar} avatarExternalImage={avatarExternalImage || ''} winnerData={winnerData} />
    } else if (winnerPopupType === WinnerPopupType.TOURNAMENT_WINNER) {
      return <TourneyRankWinner lottieRef={tourneyRankRef} userNickname={userNickname} avatarImage={avatarImage} activeAvatar={activeAvatar} avatarExternalImage={avatarExternalImage || ''} winnerData={winnerData} />
    } else if (winnerPopupType === WinnerPopupType.TOURNAMENT_BUST_OUT) {
      return <TourneyBustOut userNickname={userNickname} avatarImage={avatarImage} activeAvatar={activeAvatar} avatarExternalImage={avatarExternalImage || ''} winnerData={winnerData} />
    } else if (winnerPopupType === WinnerPopupType.BOUNTY_WIN) {
      return <TourneyBounty participants={participants} bounty={bounty} />
    } else if (winnerPopupType === WinnerPopupType.MEGA_SPLASH) {
      return <MegaSplash winnerData={winnerData} />
    }

    return null
  }, [winnerData])

  const getPopupBackgroundImage = useCallback(() => {
    if (winnerData.winnerPopupType === WinnerPopupType.TOURNAMENT_WINNER) {
      return winnerData.winAmount ? images[`image_tournament_winner_congratulations_rank_${winnerData.rank}`] : images.image_tournament_bust_out
    } else if (winnerData.winnerPopupType === WinnerPopupType.TOURNAMENT_BUST_OUT) {
      return (winnerData.winAmount || winnerData.ticket) ? images.image_tournament_bust_out_congratulations : images.image_tournament_bust_out
    } else if (winnerData.winnerPopupType === WinnerPopupType.BOUNTY_WIN) {
      return images.image_tournament_bounty_congratulations
    } else if (winnerData.winnerPopupType === WinnerPopupType.MEGA_SPLASH) {
      return getImage('splash_winner_popup')
    } else {
      return images.image_winner_congratulations
    }
  }, [winnerData])

  const buttonStyle = useMemo(() => {
    const isBigPotWinner = winnerData.winnerPopupType === WinnerPopupType.BIG_POT
    const isHandStrengthWinner = winnerData.winnerPopupType === WinnerPopupType.BIG_HAND_STRENGTH
    const isMegaSplash = winnerData.winnerPopupType === WinnerPopupType.MEGA_SPLASH

    if (isMegaSplash) {
      return {
        borderColor: colors.palette.yellowA1,
        backgroundColor: colors.palette.black1C1,
        textColor: colors.palette.orangeFFC
      }
    } else if (winnerData.winAmount && topRanks.includes(winnerData.rank || 0)) {
      switch (winnerData.rank) {
        case 1:
          return {
            borderColor: colors.palette.yellowA1,
            backgroundColor: colors.palette.black1C1,
            textColor: colors.palette.orangeFFC
          }
        case 2:
          return {
            borderColor: colors.palette.grey767,
            backgroundColor: colors.palette.black2A2,
            textColor: colors.palette.greyC7
          }
        default:
          return {
            borderColor: colors.palette.brownB14,
            backgroundColor: colors.palette.grey361,
            textColor: colors.palette.redFFB0
          }
      }
    } else if (!isBigPotWinner && !isHandStrengthWinner) {
      return {
        borderColor: colors.palette.grey888,
        backgroundColor: colors.palette.black2D2,
        textColor: colors.palette.greyB8
      }
    }

    return {}
  }, [winnerData])

  const primaryButton = useMemo(() => ({
    onPress: onDownload,
    text: 'Save',
    icon: images.image_winner_save_to_gallery,
    image: null,
    buttonStyle,
    textColor: buttonStyle?.textColor
  }), [winnerData])

  const secondaryButton = useMemo(() => {
    const isBountyPopup = winnerData.winnerPopupType === WinnerPopupType.BOUNTY_WIN

    if (isBountyPopup) {
      return {
        onPress: hide,
        text: 'Close',
        icon: images.image_close_popup,
        image: null,
        buttonStyle,
        textColor: buttonStyle?.textColor
      }
    } else {
      return {
        onPress: isSharing ? undefined : onShare,
        text: isSharing ? 'Sharing...' : 'Share',
        icon: images.image_winner_share,
        image: null,
        buttonStyle,
        textColor: buttonStyle?.textColor
      }
    }
  }, [winnerData, buttonStyle, isSharing])

  useImperativeHandle(ref, () => ({ show, hide }))

  if (winnerData.winnerPopupType === WinnerPopupType.NONE) {
    return null
  }

  const isBigPotWinner = winnerData.winnerPopupType === WinnerPopupType.BIG_POT
  const isHandStrengthWinner = winnerData.winnerPopupType === WinnerPopupType.BIG_HAND_STRENGTH
  const isTournamentPopup = winnerData.winnerPopupType === WinnerPopupType.TOURNAMENT_WINNER
  const isBustOutPopup = winnerData.winnerPopupType === WinnerPopupType.TOURNAMENT_BUST_OUT
  const isBountyPopup = winnerData.winnerPopupType === WinnerPopupType.BOUNTY_WIN
  const isMegaSplash = winnerData.winnerPopupType === WinnerPopupType.MEGA_SPLASH

  return (
    <SwipeModal
      tag={'PokerModalWinnerPopup'}
      ref={winnerModalRef}
      showHeader={false}
      onBackdropPress={hide}
      backdropColor={colors.palette.black0090}
      modalStyle={styles.Modal}
      containerStyle={styles.ModalContainer}
      inOutAnimation={ModalAnimation.FADE}
      modalType={ModalType.REANIMATED}
      onModalHide={onModalHide}
    >
      <CustomTouchableOpacity onPress={hide} activeOpacity={1}>
        {(isBigPotWinner || isHandStrengthWinner) && <CustomLottieView ref={sparklesRef} style={styles.SparklesCelebration} onAnimationLoaded={() => sparklesRef?.current?.play()} source={Lotties.WinnerPopupGCeleb} autoPlay={false} loop={false} />}
        {(isTournamentPopup || (isBustOutPopup && (winnerData.winAmount || winnerData.ticket))) && <View pointerEvents='none' style={styles.TourneyCelebrationContainer}>
          <CustomLottieView ref={sparklesRef} onAnimationLoaded={() => sparklesRef?.current?.play()} style={styles.TourneyCelebration} source={Lotties.WinnerPopupTCeleb} autoPlay={false} loop={false} />
        </View>}
        {isMegaSplash && <View pointerEvents='none' style={[styles.TourneyCelebrationContainer, styles.SplashCelebrationContainer]}>
          <CustomLottieView ref={sparklesRef} onAnimationLoaded={() => sparklesRef?.current?.play()} style={styles.TourneyCelebration} source={Lotties.SplashPotWinnerPopup} autoPlay={false} loop={false} />
        </View>}
        <ViewShot ref={viewShotRef} style={styles.ShareView}>
          <CustomImage
            style={[
              styles.CongratulationsPopup,
              isMegaSplash ? styles.MegaSplashPopup : {},
              isTournamentPopup ? styles.TournamentCongratulationsPopup : {},
              isBustOutPopup ? styles.TournamentBustOutCongratulationsPopup : {},
              (isBustOutPopup && !winnerData.winAmount && !winnerData.ticket) ? styles.TournamentBustOutPopup : {},
              isBountyPopup ? styles.TournamentBountyPopup : {}
            ]}
            source={getPopupBackgroundImage()}
            contentFit={'contain'}
          />
          {(isBigPotWinner || isHandStrengthWinner) && <CustomLottieView style={styles.LightsCelebration} source={Lotties.WinnerPopupRays} autoPlay={true} loop={true} />}
          <WinnerPopup />
        </ViewShot>
        <View style={[styles.ActionButtons, !primaryButton.image && styles.CommonButtons]}>
          <FooterButton buttonStyle={primaryButton.buttonStyle} textColor={primaryButton.textColor} onPress={primaryButton.onPress} text={primaryButton.text} iconImage={primaryButton.icon} />
          <FooterButton buttonStyle={secondaryButton.buttonStyle} textColor={secondaryButton.textColor} onPress={secondaryButton.onPress} text={secondaryButton.text} iconImage={secondaryButton.icon} />
        </View>
      </CustomTouchableOpacity>
    </SwipeModal>
  )
})

PokerModalWinnerPopup.displayName = 'PokerModalWinnerPopup'
