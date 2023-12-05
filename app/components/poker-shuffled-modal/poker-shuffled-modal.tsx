import React, { useEffect, useRef, useState } from 'react'
import { Animated, Easing, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import {
  CaptureShot,
  Device,
  generateBranchObjectLink, PACK_VERSION,
  REDIRECTION_TYPE,
  RNShare,
  TRACK_EVENTS,
  trackEventCleverTapWithJustExtraParams,
} from '@utils'

import { Shorts } from '../shorts'
import {
  PokerShuffledBestFriend,
  PokerShuffledOverlay,
  PokerShuffledBadgeGrinder,
  PokerShuffledIntroSelf,
  PokerShuffledTourneyPlayed,
  PokerShuffledNpsGold,
  PokerShuffledMostUsedEmoji,
  PokerShuffledRecap,
  PokerShuffledWelcome,
  PokerShuffledHighestWinHand,
  PokerShuffledIntroTourney,
  PokerShuffledTourneyCashed,
  PokerShuffledBadgeTitan,
  PokerShuffledTourneyBigWin,
  PokerShuffledTourneyTopSpot,
  PokerShuffledBadgeDominator,
  PokerShuffledDaysSpent,
  PokerShuffledMostUsedThrowable,
  PokerShuffledIntroFriend,
  PokerShuffledFavouriteOpponent,
  PokerShuffledRival,
  PokerShuffledBadgePlayerSlayer,
  PokerShuffledIntroExtras,
  PokerShuffledNpsBronze,
  PokerShuffledNpsSilver,
  PokerShuffledEnd,
  PokerShuffledEndPublic,
  PokerShuffledWithdrawls,
  PokerShuffledMoneyDistributed,
  PokerShuffledLakhpatis,
  PokerShuffledIntroSingleBiggestWin,
  PokerShuffledSingleBiggestWin,
  PokerShuffledIntroLeaderboard,
  PokerShuffledLeaderboardPrizes,
  PokerShuffledIntroTopStates,
  PokerShuffledStatesMostTournament,
  PokerShuffledStatesMostTournamentCashed,
  PokerShuffledStatesMostTournamentPodium,
  PokerShuffledStatesLeaderboardsWinnings,
  PokerShuffledStatesBiggestPot,
  PokerShuffledRoyalFlushes,
  PokerShuffledPublicEmoji,
  PokerShuffledPublicThrowable,
  PokerShuffledRecapBadge,
  PokerShuffledBadgeGloryHunter,
} from './components'

import { styles } from './poker-shuffled-modal.styles'
import { translate } from '@translate'

export const PokerShuffledModal = observer(() => {
  const store = useStores()
  const { isShuffleModalVisible, shuffleLastUpdated, showGeneric, personalData, publicData, isPersonalVisible } = store.PokerShuffledStore
  const overlayRef = useRef(null)
  const shortsRef = useRef(null)
  const animationRef = useRef(null)
  const animatedValue = useRef(new Animated.Value(0)).current
  const branchLinkRef = useRef(null)
  const activeScreenKey = useRef(null)
  const [isShareModalOpen, setIsShareModalOpen] = useState(false)

  const shareMessage = `Hey, PokerBaazi Shuffled 2023 is live and I just got a reason to brag. \u{1F609} Check out the fun we had this year on the PokerBaazi tables.\n__LINK__`
  const referShareCustomMetadata = {
    'redirection_type': REDIRECTION_TYPE.MODAL,
    'redirection_url': 'PokerShuffledModal',
  }

  const onActiveIndexChanged = (_: any, screen: any) => {
    activeScreenKey.current = screen?.key
    overlayRef?.current?.resetShareButtonAnimation()
    overlayRef?.current?.animateShareButton()
  }

  const getBranchData = async () => {
    if (!branchLinkRef.current) {
      const branchLinkData = await generateBranchObjectLink(
        "PokerBaazi Shuffled '23",
        "PokerBaazi Shuffled '23",
        referShareCustomMetadata,
        translate(`inviteAndEarn.branchShareReferFeature`),
        translate(`inviteAndEarn.branchShareReferGenericChannel`),
        translate(`inviteAndEarn.branchShareReferCampaign`),
        translate(`inviteAndEarn.branchShareReferDesktopUrl`),
      )
      if (branchLinkData.url) {
        branchLinkRef.current = branchLinkData.url
      }
    }
  }

  const onPressShare = async () => {
    trackEventCleverTapWithJustExtraParams(TRACK_EVENTS.SHUFFLED_SHARE_BUTTON_CLICKED, store.AuthStore, {
      user_id: store.AuthStore.userId,
      username: store.AuthStore.userNickname,
      pack_version: PACK_VERSION,
      screen_name: activeScreenKey?.current
    }, true)

    overlayRef.current.hideButtons()
    shortsRef.current.hideIndicators()
    const imageUri = await CaptureShot.captureScreen({
      format: 'jpg',
      result: 'data-uri',
      quality: 0.8,
    })
    overlayRef.current.showButtons()
    shortsRef.current.showIndicators()

    if (imageUri) {
      await getBranchData()
      const options: any = {
        title: "PokerBaazi Shuffled '23",
        subject: "PokerBaazi Shuffled '23",
        url: imageUri,
        type: 'image/jpeg',
        failOnCancel: true
      }

      if (Device.isAndroid) {
        options.filename = `PokerBaazi-Shuffled-23-${activeScreenKey.current}`
        options.message = branchLinkRef.current
          ? shareMessage.replace('__LINK__', branchLinkRef.current)
          : shareMessage.replace('__LINK__', '')
      }

      try {
        setIsShareModalOpen(true)
        const result = await RNShare.open(options)
        if (result) {
          setIsShareModalOpen(false)
        }
      } catch (error) {
        setIsShareModalOpen(false)
      }
    }
  }

  const onClosePress = () => {
    trackEventCleverTapWithJustExtraParams(TRACK_EVENTS.SHUFFLED_CLOSED, store.AuthStore, {
      userId: store.AuthStore.userId,
      username: store.AuthStore.userNickname,
      packVersion: PACK_VERSION
    }, true)
    overlayRef?.current?.resetShareButtonAnimation()
    store.PokerShuffledStore.setShuffleModalVisible(false)
  }

  useEffect(() => {
    if (isShuffleModalVisible) {
      store.PokerShuffledStore.fetchPokerShuffleData()
      store.AudioPlayerStore.setPlaying(false)
    }
  }, [isShuffleModalVisible])

  useEffect(() => {
    if (isShuffleModalVisible && shuffleLastUpdated) {
      animatedValue.setValue(0)
      animationRef.current = Animated.loop(
        Animated.timing(animatedValue, { toValue: 1, duration: 5000, useNativeDriver: true, easing: Easing.linear }),
      )
      animationRef.current.start()
    } else {
      animationRef.current?.stop()
      animatedValue.setValue(0)
    }
  }, [isShuffleModalVisible && shuffleLastUpdated])

  useEffect(() => {
    return () => animationRef.current?.stop()
  }, [])
  useEffect(() => {
    if (isShuffleModalVisible) {
      if (!store.isLobbyConnected || isShareModalOpen || store.isAppMinimized) {
        shortsRef?.current?.pause()
        overlayRef?.current?.pauseAudio()
      } else {
        shortsRef?.current?.start()
        overlayRef?.current?.playAudio()
      }
    }
  }, [store.isAppMinimized, store.isLobbyConnected, isShareModalOpen])

  if (!isShuffleModalVisible) {
    return null
  }

  const commonProps = { animatedValue }

  const screens: { key: string; Component: any; props: any }[] = []

  if (showGeneric) {
    if (publicData) {
      // Push public screens here
      screens.push({ key: 'PokerShuffledPublicWelcome', Component: PokerShuffledWelcome, props: { ...commonProps, isPrivate: false } })
      // withdrawals
      screens.push({ key: 'PokerShuffledWithdrawls', Component: PokerShuffledWithdrawls, props: commonProps })
      // prize money distributions
      screens.push({ key: 'PokerShuffledMoneyDistributed', Component: PokerShuffledMoneyDistributed, props: commonProps })
      // lakhpatis
      screens.push({ key: 'PokerShuffledLakhpatis', Component: PokerShuffledLakhpatis, props: commonProps })
      // biggest win(goat)
      screens.push({ key: 'PokerShuffledIntroSingleBiggestWin', Component: PokerShuffledIntroSingleBiggestWin, props: commonProps })
      screens.push({ key: 'PokerShuffledSingleBiggestWin', Component: PokerShuffledSingleBiggestWin, props: commonProps })
      // leaderboard prizes
      screens.push({ key: 'PokerShuffledIntroLeaderboard', Component: PokerShuffledIntroLeaderboard, props: commonProps })
      screens.push({ key: 'PokerShuffledLeaderboardPrizes', Component: PokerShuffledLeaderboardPrizes, props: commonProps })
      // top state winnings
      screens.push({ key: 'PokerShuffledTopStates', Component: PokerShuffledIntroTopStates, props: commonProps })
      screens.push({ key: 'PokerShuffledStatesMostTournament', Component: PokerShuffledStatesMostTournament, props: commonProps })
      screens.push({ key: 'PokerShuffledStatesMostTournamentCashed', Component: PokerShuffledStatesMostTournamentCashed, props: commonProps })
      screens.push({ key: 'PokerShuffledStatesMostTournamentPodium', Component: PokerShuffledStatesMostTournamentPodium, props: commonProps })
      screens.push({ key: 'PokerShuffledStatesLeaderboardsWinnings', Component: PokerShuffledStatesLeaderboardsWinnings, props: commonProps })
      screens.push({ key: 'PokerShuffledStatesBiggestPot', Component: PokerShuffledStatesBiggestPot, props: commonProps })
      // screens.push({ key: 'PokerShuffledStatesBiggest', Component: PokerShuffledStatesBiggestPot, props: commonProps })
      // royal flushes
      screens.push({ key: 'PokerShuffledRoyalFlushes', Component: PokerShuffledRoyalFlushes, props: commonProps })
      // most used public emoji
      screens.push({ key: 'PokerShuffledPublicEmoji', Component: PokerShuffledPublicEmoji, props: commonProps })
      // // most used public throwable
      screens.push({ key: 'PokerShuffledPublicThrowable', Component: PokerShuffledPublicThrowable, props: commonProps })
      screens.push({ key: 'PokerShuffledPublicEnd', Component: PokerShuffledEndPublic, props: commonProps })
    }
  } else {
    // Push private specific screens here
    if (personalData && isPersonalVisible) {

      screens.push({ key: 'PokerShuffledPrivateWelcome', Component: PokerShuffledWelcome, props: { ...commonProps, isPrivate: true } })
      // self frame
      if (personalData?.noDaysPlayed ||
         (personalData?.daysPlayedBadge && personalData?.daysPlayedBadgePercentage) ||
         (personalData?.biggestWinAmount && personalData?.isRitGame && personalData?.playerCard && personalData?.tableCard1 && personalData?.tableCard2) ||
         (personalData?.emojiId && personalData?.emojiPosition) ||
         (personalData?.throwableId && personalData?.throwablePercentage)) {

        screens.push({ key: 'PokerShuffleIntroSelf', Component: PokerShuffledIntroSelf, props: commonProps })
        personalData?.noDaysPlayed &&
          screens.push({ key: 'PokerShuffleDaysSpent', Component: PokerShuffledDaysSpent, props: commonProps })
        personalData?.daysPlayedBadge && personalData?.daysPlayedBadgePercentage &&
          screens.push({ key: 'PokerShuffledBadgeGrinder', Component: PokerShuffledBadgeGrinder, props: commonProps })
        personalData?.biggestWinAmount && personalData?.playerCard && personalData?.tableCard1 &&
          screens.push({ key: 'PokerShuffledHighestWinHand', Component: PokerShuffledHighestWinHand, props: commonProps })
        personalData?.emojiId && personalData?.emojiPosition &&
          screens.push({ key: 'PokerShuffledMostUsedEmoji', Component: PokerShuffledMostUsedEmoji, props: commonProps })
        personalData?.throwableId && personalData?.throwablePercentage &&
          screens.push({ key: 'PokerShuffledMostUsedThrowable', Component: PokerShuffledMostUsedThrowable, props: commonProps })
      }

      // // friend frame
      if ((personalData?.rivalUserName) ||
      (personalData?.favOpponentUserName) ||
      (personalData?.favOpponentBadge && personalData?.favOpponentBadgePercentage) ||
      (personalData?.bestFriendUserName && personalData?.bestFriendHandsPlayedCount)) {

        screens.push({ key: 'PokerShuffledIntroFriend', Component: PokerShuffledIntroFriend, props: commonProps })
        personalData?.rivalUserName &&
          screens.push({ key: 'PokerShuffledRival', Component: PokerShuffledRival, props: commonProps })
        personalData?.favOpponentUserName &&
          screens.push({ key: 'PokerShuffledFavouriteOpponent', Component: PokerShuffledFavouriteOpponent, props: commonProps })
        personalData?.favOpponentBadge && personalData?.favOpponentBadgePercentage &&
          screens.push({ key: 'PokerShuffledBadgePlayerSlayer', Component: PokerShuffledBadgePlayerSlayer, props: commonProps })
        personalData?.bestFriendUserName && personalData?.bestFriendHandsPlayedCount && // personalData?.bestFriendAvatarImg &&
          screens.push({ key: 'PokerShuffledBestFriend', Component: PokerShuffledBestFriend, props: commonProps })
      }

      // // tourney
      if (personalData?.noTournamentsPlayed ||
        (personalData?.tournamentPlayedBadge && personalData?.tournamentPlayedBadgePercentage) ||
        (personalData?.tourCashed && personalData?.tourCashedPercentage) ||
        (personalData?.tourWinBadge && personalData?.tourWinBadgePercentage) ||
        personalData?.biggestTourWinAmount ||
        personalData?.tourRankHolder ||
        personalData?.tourRankHolderBadge) {

        screens.push({ key: 'PokerShuffledIntroTourney', Component: PokerShuffledIntroTourney, props: commonProps })
        personalData?.noTournamentsPlayed &&
          screens.push({ key: 'PokerShuffledTourneyPlayed', Component: PokerShuffledTourneyPlayed, props: commonProps })
        personalData?.tournamentPlayedBadge && personalData?.tournamentPlayedBadgePercentage &&
          screens.push({ key: 'PokerShuffledBadgeGloryHunter', Component: PokerShuffledBadgeGloryHunter, props: commonProps })
        personalData?.tourCashed && personalData?.tourCashedPercentage &&
          screens.push({ key: 'PokerShuffledTourneyCashed', Component: PokerShuffledTourneyCashed, props: commonProps })
        personalData?.tourWinBadge && personalData?.tourWinBadgePercentage &&
        screens.push({ key: 'PokerShuffledBadgeTitan', Component: PokerShuffledBadgeTitan, props: commonProps })
        personalData?.biggestTourWinAmount &&
          screens.push({ key: 'PokerShuffledTourneyBigWin', Component: PokerShuffledTourneyBigWin, props: commonProps })
        personalData?.tourRankHolder &&
          screens.push({ key: 'PokerShuffledTourneyTopSpot', Component: PokerShuffledTourneyTopSpot, props: commonProps })
        personalData?.tourRankHolderBadge &&
          screens.push({ key: 'PokerShuffledBadgeDominator', Component: PokerShuffledBadgeDominator, props: commonProps })
      }

      // //  extra frame
      if (
        (personalData?.stateHeroList && personalData?.stateHeroList?.[0]?.userRealName && personalData?.stateHeroList?.[0]?.userState && personalData?.stateHeroList?.[0]?.userMedalRank) ||
        (personalData?.stateHeroList && personalData?.stateHeroList?.[1]?.userRealName && personalData?.stateHeroList?.[1]?.userState && personalData?.stateHeroList?.[1]?.userMedalRank) ||
        (personalData?.stateHeroList && personalData?.stateHeroList?.[2]?.userRealName && personalData?.stateHeroList?.[2]?.userState && personalData?.stateHeroList?.[2]?.userMedalRank)
      ) {

        screens.push({ key: 'PokerShuffledIntroExtras', Component: PokerShuffledIntroExtras, props: commonProps })
        personalData?.stateHeroList && personalData?.stateHeroList?.[0]?.userRealName && personalData?.stateHeroList?.[0]?.userState && personalData?.stateHeroList?.[0]?.userMedalRank &&
          screens.push({ key: 'PokerShuffledNpsGold', Component: PokerShuffledNpsGold, props: commonProps })
        personalData?.stateHeroList && personalData?.stateHeroList?.[1]?.userRealName && personalData?.stateHeroList?.[1]?.userState && personalData?.stateHeroList?.[1]?.userMedalRank &&
          screens.push({ key: 'PokerShuffledNpsSilver', Component: PokerShuffledNpsSilver, props: commonProps })
        personalData?.stateHeroList && personalData?.stateHeroList?.[2]?.userRealName && personalData?.stateHeroList?.[2]?.userState && personalData?.stateHeroList?.[2]?.userMedalRank &&
          screens.push({ key: 'PokerShuffledNpsBronze', Component: PokerShuffledNpsBronze, props: commonProps })
      }

      if ((personalData?.rivalUserName) ||
        (personalData?.favOpponentUserName) ||
        (personalData?.biggestWinAmount) ||
        personalData?.biggestTourWinAmount) {

        screens.push({ key: 'PokerShuffledRecap', Component: PokerShuffledRecap, props: commonProps })
      }

      if ((personalData?.daysPlayedBadge && personalData?.daysPlayedBadgePercentage) ||
        (personalData?.favOpponentBadge && personalData?.favOpponentBadgePercentage) ||
        (personalData?.tournamentPlayedBadge && personalData?.tournamentPlayedBadgePercentage) ||
        (personalData?.tourWinBadge && personalData?.tourWinBadgePercentage) ||
        (personalData?.tourRankHolderBadge)) {

        screens.push({ key: 'PokerShuffledRecapBadge', Component: PokerShuffledRecapBadge, props: commonProps })
      }

      // //  end frame
      screens.push({ key: 'PokerShuffledPrivateEnd', Component: PokerShuffledEnd, props: { ...commonProps, isPrivate: true } })

    }

  }
  return (
    <View style={styles.Container}>
      <Shorts ref={shortsRef} screens={screens} onActiveIndexChanged={onActiveIndexChanged} />
      <PokerShuffledOverlay ref={overlayRef} onPressShare={onPressShare} onClosePress={onClosePress} showGeneric={showGeneric} />
    </View>
  )
})
