import { Alert, ImageStyle, Linking } from 'react-native'
import { StackActions } from '@react-navigation/native'

import { parseBool } from '@baazi-games/js-common-utils'
import { Storage } from '@baazi-games/rn-utils-storage'
import { Logger } from '@baazi-games/rn-services-logger'

import { BottomSheetDialogProps } from '@components'
import { ChatBot, RNBranch } from '@services'
import { config } from '@config'
import { defaultTourneyFilterValues, StoreRef } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import { GameLobbyUtils, RootNavigation } from '@utils'

import { GAME_LIST_TYPE } from '@constants'

import {
  CASH_LOBBY_LISTING_SCREENS,
  FREEROLL_PRACTICE_TABS,
  GUEST_SCREENS,
  PRACTICE_LOBBY_LISTING_SCREENS,
  TOURNEY_LISTING_SCREENS
} from '../constants/navigation.constants'

import { openFullInternalBrowser } from './in-app-browser'
import { dialPhoneNumber } from './phone-number'
import { TRACK_EVENTS, trackEventCleverTap } from './track-events'
import { POKER_TV_DEEPLINKED_SCREENS, POKER_VIDEO_DETAILS_FROM_TYPE } from '@constants'

const LOBBY_LISTING_SCREENS = [...CASH_LOBBY_LISTING_SCREENS, ...TOURNEY_LISTING_SCREENS, ...PRACTICE_LOBBY_LISTING_SCREENS]

export const REDIRECTION_TYPE = {
  SCREEN: 'SCREEN',
  DEEPLINK: 'DEEPLINK',
  WEBLINK: 'WEBLINK',
  MODAL: 'MODAL',
  DIAL_NUMBER: 'DIAL_NUMBER',
  SEND_MAIL: 'SEND_MAIL',
  CHAT_BOT: 'CHAT_BOT',
  GAMELISTING: 'GAMELISTING',
  TOURNAMENT: 'TOURNAMENT',
  HAND_REPLAYER: 'HAND_REPLAYER',
  EXIT: 'EXIT',
  LOGOUT: 'LOGOUT'
}

const SCREEN_MAPPING = {
  MyCareerTab: 'PokerShots'
}

const isCustomAlert = (extraParams?: ExtraParamsType): string | boolean | undefined => parseBool(extraParams?.showCustomAlert || false) && extraParams?.header && extraParams?.message

const isDefaultAlert = (extraParams?: ExtraParamsType): string | boolean | undefined => parseBool(extraParams?.showAlert || false) && extraParams?.alertText

const isAlert = (item: DeeplinkNavigationDataType): boolean => {
  if (item?.redirectionParams?.extraParams && isCustomAlert(item.redirectionParams.extraParams)) {
    const { header, message, imageUri = '', footerText = '', alertImageStyle } = item.redirectionParams.extraParams
    const imageSource = imageUri ? { uri: imageUri } : null
    const  footerButtons = footerText ? [{ text: footerText }] : undefined
    let customImageStyle: ImageStyle = {}
    if (alertImageStyle && JSON.parse(alertImageStyle)) {
      customImageStyle = JSON.parse(alertImageStyle)
    }
    const data: BottomSheetDialogProps = { header, message, imageSource, footerButtons, imageStyle: customImageStyle, children: null, enableDynamicSizing: true }
    StoreRef.store?.ToasterStore.showBottomSheetDialog(data, { translate: false })
    return true
  } else if (isDefaultAlert(item?.redirectionParams?.extraParams)) {
    Alert.alert('', item?.redirectionParams?.extraParams?.alertText)
    return true
  }
  return false
}

const isTutorialScreen = (item: DeeplinkNavigationDataType): boolean => item.redirectionParams?.redirectionUrl === 'InteractiveTutorial' || item.redirectionParams?.redirectionUrl === 'TutorialStartScreen'

const handleCleverTapEvent = (source: string): void => {
  trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_BANNER_CLICKED, StoreRef.store?.AuthStore, { source, screenName: StoreRef.store?.NavigationState?.currentRouteName })
}

const handleLobbyListingNavigation = (route: string, params?: ExtraParamsType, replace = false): void => {

  if (route === 'HomeTourney' && params && parseBool(params.filters) && StoreRef.store) {
    StoreRef.store.HomeTourneysListStore.filterDetails.resetFilter()
    StoreRef.store.HomeTourneysListStore.filterDetails.applyFilter({
      buyInHigh: parseBool(params.buyInHigh) || defaultTourneyFilterValues.buyInHigh,
      buyInLow: parseBool(params.buyInLow) || defaultTourneyFilterValues.buyInLow,
      buyInMid: parseBool(params.buyInMid) || defaultTourneyFilterValues.buyInMid,
      categoryFeatured: parseBool(params.categoryFeatured) || defaultTourneyFilterValues.categoryFeatured,
      categoryHideSatellites: parseBool(params.categoryHideSatellites) || defaultTourneyFilterValues.categoryHideSatellites,
      categoryStarted: parseBool(params.categoryStarted) || defaultTourneyFilterValues.categoryStarted,
      categoryUpcoming: parseBool(params.categoryUpcoming) || defaultTourneyFilterValues.categoryUpcoming,
      formatAll: parseBool(params.formatAll) || defaultTourneyFilterValues.formatAll,
      formatFreezeOut: parseBool(params.formatFreezeOut) || defaultTourneyFilterValues.formatFreezeOut,
      formatKnockOut: parseBool(params.formatKnockOut) || defaultTourneyFilterValues.formatKnockOut,
      formatLiveTournaments: parseBool(params.formatLiveTournaments) || defaultTourneyFilterValues.formatLiveTournaments,
      formatMultiFlight: parseBool(params.formatMultiFlight) || defaultTourneyFilterValues.formatMultiFlight,
      formatReBuyAddOn: parseBool(params.formatReBuyAddOn) || defaultTourneyFilterValues.formatReBuyAddOn,
      formatReEntry: parseBool(params.formatReEntry) || defaultTourneyFilterValues.formatReEntry,
      formatTimeBomb: parseBool(params.formatTimeBomb) || defaultTourneyFilterValues.formatTimeBomb,
      formatWinTheButtons: parseBool(params.formatWinTheButtons) || defaultTourneyFilterValues.formatWinTheButtons,
      gameTypePlo: parseBool(params.gameTypePlo) || defaultTourneyFilterValues.gameTypePlo,
      gameTypeTexas: parseBool(params.gameTypeTexas) || defaultTourneyFilterValues.gameTypeTexas,
      maxBuyIn: +(params.maxBuyIn || 0) || defaultTourneyFilterValues.maxBuyIn,
      minBuyIn: +(params.minBuyIn || 0) || defaultTourneyFilterValues.minBuyIn,
      sortBy: params.sortBy || defaultTourneyFilterValues.sortBy
    })
  }

  if (replace) {
    RootNavigation.dispatch(StackActions.replace(route, params))
  } else {
    RootNavigation.navigate(route, params)
  }
}

export const deeplinkNavigate = async (item: DeeplinkNavigationDataType, source = '', customData = {}, launchMessage = ''): Promise<void> => {
  Logger.log(`DeeplinkNavigate::deeplinkNavigate - data: ${JSON.stringify(item)}`)
  const isLoggedIn = StoreRef.store?.AuthStore.isLoggedIn

  if (Object.keys(item.redirectionParams?.extraParams?.triggerEvent || {}).length > 0) {
    const { eventName = '', firebase = false, facebook = false, plotline = false, eventParams = {} }: { eventName: string; clevertap: boolean; firebase: boolean; facebook: boolean; plotline: boolean; eventParams: ObjectType } = item.redirectionParams?.extraParams?.triggerEvent as unknown as { eventName: string; clevertap: boolean; firebase: boolean; facebook: boolean; plotline: boolean; eventParams: ObjectType } || {}
    trackEventCleverTap(eventName, StoreRef.store?.AuthStore, eventParams, firebase, plotline, facebook)
  }

  if (isAlert(item) || !StoreRef.store) {
    return
  }

  if ([item.redirectionType, item.redirectionParams?.redirectionUrl].includes(REDIRECTION_TYPE.CHAT_BOT)) {
    const { personalInformation } = StoreRef.store.UserStore
    const { uuid, username, mobile, email, firstName, lastName } = personalInformation
    const { supportConfig } = StoreRef.store.AppStaticConfigStore

    if (supportConfig?.haptikEnabled) {
      ChatBot.startChat(
        uuid,
        username,
        mobile,
        email,
        {
          ...customData,
          firstName: String(firstName || 'NA'),
          lastName: String(lastName || 'NA')
        },
        launchMessage
      )
    } else {
      const queryString = StoreRef.store.UserStore.getProfileQueryString()
      RootNavigation.navigate('BrowserView', {
        uri: `${config.CHAT_WITH_US}?${queryString}`,
        title: 'Helpdesk',
        showHeader: false
      })
    }
    return
  }

  if (item.redirectionType && item.redirectionType === REDIRECTION_TYPE.EXIT) {
    RootNavigation.goBack()
    return
  }

  if (!item.redirectionType || !item.redirectionParams || !RootNavigation) {
    return
  }

  let canNavigate = true
  if (isLoggedIn) {
    if (item.redirectionParams.redirectionUrl && GUEST_SCREENS.includes(item.redirectionParams.redirectionUrl)) {
      // Logger.warn('Cannot navigate to a pre-login screen since user is logged in')
      canNavigate = false
    }
  } else {
    if (item.redirectionType === REDIRECTION_TYPE.SCREEN && !GUEST_SCREENS.includes(item.redirectionParams.redirectionUrl || '')) {
      // Logger.warn('Cannot navigate to a post-login screen since user is not logged in. Will save this and navigate him post login')
      canNavigate = false
      await Storage.save(config.DEEP_LINKING_CONFIG.deepLinkItemStorageKey, item)
    }
  }
  if (!canNavigate) {
    return
  }
  if (item.redirectionType === REDIRECTION_TYPE.SCREEN && item.redirectionParams.redirectionUrl) {
    if (isTutorialScreen(item)) {
      handleCleverTapEvent(source)
    }
    const trimmedRedirectionUrl = item.redirectionParams?.redirectionUrl?.trim()
    const navigationScreen = SCREEN_MAPPING[trimmedRedirectionUrl] || trimmedRedirectionUrl
    // handling for getting stringified video object from back office
    const isPokerTvVideoDetailsRedirection = trimmedRedirectionUrl === 'PokerTvVideoDetails'
    const pokerTvVideoDetailsExtraParams: ObjectType = { ...item.redirectionParams.extraParams }
    const isPokerTvShortsRedirection = trimmedRedirectionUrl === 'PokerTvShorts'
    const pokerTvShortsExtraParams: ObjectType = { ...item.redirectionParams.extraParams }

    if (isPokerTvVideoDetailsRedirection) {
      const extraParams = item.redirectionParams.extraParams
      if (extraParams?.video) {
        const videoString = item?.redirectionParams?.extraParams?.video || ''
        let video
        if (typeof videoString === 'string') {
          try {
            video = JSON.parse(videoString)
          } catch (error) {
            console.error('Invalid JSON format:', error)
            video = videoString
          }
        } else {
          video = videoString
        }
        pokerTvVideoDetailsExtraParams.video = video
        pokerTvVideoDetailsExtraParams.from = POKER_VIDEO_DETAILS_FROM_TYPE.other
      }
    } else if (isPokerTvShortsRedirection) {
      const extraParams = item.redirectionParams.extraParams
      if (extraParams?.shortsItem) {
        const shortsString = item?.redirectionParams?.extraParams?.shortsItem || ''
        let shortsItem
        if (typeof shortsString === 'string') {
          try {
            shortsItem = JSON.parse(shortsString)
          } catch (error) {
            console.error('Invalid JSON format:', error)
            shortsItem = shortsString
          }
        } else {
          shortsItem = shortsString
        }
        pokerTvShortsExtraParams.shortsItem = shortsItem
      }
    }

    const params = (isPokerTvVideoDetailsRedirection || isPokerTvShortsRedirection)
      ? isPokerTvShortsRedirection
        ? pokerTvShortsExtraParams
        : pokerTvVideoDetailsExtraParams
      : item.redirectionParams.extraParams

    if (POKER_TV_DEEPLINKED_SCREENS.includes(trimmedRedirectionUrl)) {
      RootNavigation.navigate('PokerTV', { screen: 'PokerTvHome', params: {tab: 'PokerTvMain'}})
    }

    RootNavigation.navigate(
      navigationScreen, {
        source,
        inviteCode: item.redirectionParams.inviteCode ? item.redirectionParams.inviteCode : '',
        signUpCode: item.redirectionParams.signUpCode ? item.redirectionParams.signUpCode : '',
        ...params
      }
    )
  } else if (item.redirectionType === REDIRECTION_TYPE.WEBLINK && item.redirectionParams.redirectionUrl) {
    if (item.redirectionParams.browserRedirection && item.redirectionParams.browserRedirection === 'internal') {
      if (item.redirectionParams?.extraParams?.fullBrowser && parseBool(item.redirectionParams?.extraParams?.fullBrowser)) {
        await openFullInternalBrowser(item.redirectionParams.redirectionUrl, (item.redirectionParams?.extraParams?.headerColor ? item.redirectionParams?.extraParams?.headerColor : colors.palette.blue04))
      } else {
        const navigationMethod = RootNavigation.push || RootNavigation.navigate
        navigationMethod(isLoggedIn ? 'BrowserView' : 'GuestBrowserView', {
          source,
          uri: item.redirectionParams.redirectionUrl,
          title: item.redirectionParams.browserHeaderName ? item.redirectionParams.browserHeaderName : 'PokerBaazi',
          showHeader: !((item.redirectionParams.showHeader && item.redirectionParams.showHeader === '0')),
          headerColor: (item.redirectionParams.headerColor ? item.redirectionParams.headerColor : colors.palette.blue04),
          backgroundColor: (item.redirectionParams.backgroundColor ? item.redirectionParams.backgroundColor : colors.palette.white),
          ...item.redirectionParams.extraParams
        })
      }
    } else {
      Linking.openURL(item.redirectionParams.redirectionUrl)
    }
  } else if (item.redirectionType === REDIRECTION_TYPE.DEEPLINK && item.redirectionParams.redirectionUrl) {

    RNBranch.default.openURL(item.redirectionParams.redirectionUrl)

  } else if (item.redirectionType === REDIRECTION_TYPE.DIAL_NUMBER && item.redirectionParams.redirectionUrl) {

    dialPhoneNumber(item.redirectionParams.redirectionUrl)

  } else if (item.redirectionType === REDIRECTION_TYPE.SEND_MAIL && item.redirectionParams.redirectionUrl) {

    Linking.openURL(`mailto:${item.redirectionParams.redirectionUrl}`)

  } else if (item.redirectionType === REDIRECTION_TYPE.MODAL && item.redirectionParams.redirectionUrl) {
    // Can be used to open any modal in the app
    if (item.redirectionParams.redirectionUrl === 'FloatingVideo') {
      const videoUrl = item.redirectionParams.extraParams?.videoUrl
      if (videoUrl) {
        const videoWidth = Number(item.redirectionParams.extraParams?.videoWidth || 200)
        const videoHeight = Number(item.redirectionParams.extraParams?.videoHeight || 300)
        StoreRef.store.AppStateStore.showFloatingVideoPlayer(true, videoUrl, videoWidth, videoHeight)
      }
    } else if (item.redirectionParams.redirectionUrl === 'HomeNavigationModal') {
      StoreRef.store.AppStateStore.setShowAllGamesModal(true)
    } else if (isTutorialScreen(item)) {
      handleCleverTapEvent(source)

      if (StoreRef.store.PokerTables.openTables?.length < 1) {
        RootNavigation.navigate('TutorialStartScreen')
      } else {
        Alert.alert(
          translate('tutorial.alreadyJoined'),
          translate('tutorial.alreadyActiveTable'),
          [
            { text: translate('commonMessages.continue'), onPress: (): null => null }
          ]
        )
      }
    }
  } else if (item.redirectionType === REDIRECTION_TYPE.GAMELISTING) {
    if (item.redirectionParams.gameType) {
      const replace = LOBBY_LISTING_SCREENS.includes(StoreRef.store.NavigationState.currentRouteName)
      if (item.redirectionParams.gameType === 'SUPERHOLDEM' || (item.redirectionParams.gameType === 'CASH' && parseBool(item.redirectionParams?.extraParams?.superHoldem))) {
        handleLobbyListingNavigation('HomeCashGamesSuperHoldem', { gameListType: GAME_LIST_TYPE.SUPER_HOLDEM, ...item.redirectionParams.extraParams }, replace)
      } else if (item.redirectionParams.gameType === 'FAST' || (item.redirectionParams.gameType === 'CASH' && parseBool(item.redirectionParams?.extraParams?.flash))) {
        handleLobbyListingNavigation('HomeCashGamesFlash', { gameListType: GAME_LIST_TYPE.ZOOM_GAME, ...item.redirectionParams.extraParams }, replace)
      } else if (item.redirectionParams.gameType === 'AOF') {
        handleLobbyListingNavigation('HomeCashGamesAof', { gameListType: GAME_LIST_TYPE.All_IN_OR_FOLD, ...item.redirectionParams.extraParams }, replace)
      } else if (item.redirectionParams.gameType === 'CASH') {
        handleLobbyListingNavigation('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, ...item.redirectionParams.extraParams }, replace)
      } else if (item.redirectionParams.gameType === 'TOURNAMENT') {
        handleLobbyListingNavigation('HomeTourney', { screen: item.redirectionParams.subGameType, ...item.redirectionParams.extraParams }, replace)
      } else if (item.redirectionParams.gameType === 'FREEROLL') {
        // Check for Practice Games only (Auto Join logic is for Practice games only)
        if (item?.redirectionParams?.subGameType === 'TAB2') {
          GameLobbyUtils.handlePracticeGamesNavigation()
        } else {
          RootNavigation.navigate('HomePracticeGames', { screen: FREEROLL_PRACTICE_TABS.freeroll.name, ...item.redirectionParams.extraParams })
        }
      } else if (item.redirectionParams.gameType === 'PRIVATE_GAMES') {
        handleLobbyListingNavigation('HomePrivateGames', item.redirectionParams.extraParams, replace)
      } else if (item.redirectionParams.gameType === 'SIT_AND_GO') {
        handleLobbyListingNavigation('HomeSitAndGo', item.redirectionParams.extraParams, replace)
      } else if (item.redirectionParams.gameType === 'OFC') {
        RootNavigation.navigate('HomeOpenFace', { gameListType: GAME_LIST_TYPE.OPEN_FACE, ...item.redirectionParams.extraParams })
      } else if (item.redirectionParams.gameType === 'BOMB_POT') {
        RootNavigation.navigate('HomeCashGamesBombPot', { gameListType: GAME_LIST_TYPE.BOMB_POT, ...item.redirectionParams.extraParams })
      }
    }
  } else if (item.redirectionType === REDIRECTION_TYPE.TOURNAMENT && item.redirectionParams) {
    const tourneyId = item.redirectionParams.tournamentId || item.redirectionParams.extraParams?.tournamentId
    const serverId = item.redirectionParams.tournamentServerId || item.redirectionParams.extraParams?.tournamentServerId
    const serverUrl = item.redirectionParams.tournamentServerUrl || item.redirectionParams.extraParams?.tournamentServerUrl
    const tourneyName = item.redirectionParams.tournamentName || item.redirectionParams.extraParams?.tournamentName || 'Tournament'
    const isNGE = item.redirectionParams.isNGETournament || item.redirectionParams.isNGE || item.redirectionParams.extraParams?.isNGE || false
    if (isNGE && tourneyId) {
      RootNavigation.navigate('HomeTourneyDetails', {
        tourney: { tourneyId, isNGE, tourneyName },
        ...item.redirectionParams.extraParams
      })
    } else if (tourneyId && serverId && serverUrl && tourneyName) {
      RootNavigation.navigate('HomeTourneyDetails', {
        tourney: { tourneyId, serverId, serverUrl, tourneyName, isNGE },
        ...item.redirectionParams.extraParams
      })
    }
  } else if (item.redirectionType === REDIRECTION_TYPE.HAND_REPLAYER) {
    if (typeof item.redirectionParams.data === 'string') {
      item.redirectionParams.data = JSON.parse(item.redirectionParams.data)
    }
    const handData = Array.isArray(item.redirectionParams.data) ? item.redirectionParams.data[0] : item.redirectionParams.data
    RootNavigation.navigate('PokerTableReplayer', {
      isPokerShotsHandHistory: true,
      gameName: 'ring',
      handData,
      isInteractiveRitEnabled: StoreRef.store?.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled
    })
  } else if (item.redirectionType === REDIRECTION_TYPE.LOGOUT) {
    StoreRef.store?.AuthStore.logout()
  }
}
