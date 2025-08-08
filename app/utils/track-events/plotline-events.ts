import Plotline from 'plotline-engage'
import { Logger } from '@baazi-games/rn-services-logger'
import { Device } from '@baazi-games/rn-utils-device'

import { deeplinkNavigate } from '../deeplink-navigate'
import { trackEventCleverTap } from './clervertap-events'

export const PLOTLINE_EVENTS = {
  PROFILE_ICON_CLICKED: 'profile_icon_clicked',
  BUYIN_MODAL_SHOWN: 'buyin-modal-shown',
  GAME_TABLE_ACTION_BUTTONS_SHOWN: 'game_table_action_buttons_shown',
  GAME_TABLE_RAISE_BAR_SHOWN: 'game_table_raise_bar_shown',
  TUTORIAL_POKER_LEVEL_SELECTED: 'tutorial_poker_level_selected',
  GAME_TABLE_BUY_IN: 'buyin',
  HOME_SCREEN_LOADED: 'home_screen_loaded',
  MY_BAD_BEATS_UNLOCKED: 'my_bad_beats_unlocked'
}

const handlePlotlineAutoScroll = (store: any, params: any) => {
  const screenLayouts = store.PlotlineStore.screenLayouts
  const scrollValue = screenLayouts[params?.layoutName?.toUpperCase()]
  scrollValue && store.PlotlineStore.autoScrollScreenRef?.current?._listRef?._scrollRef?.scrollTo({ x: 0, y: scrollValue, animated: true })
}

const handlePlotlineDeeplink = (navigation: any, store: any, params: any) => {
  if (Object.keys(params).length) {
    const plotlineDeepLinkItem = {
      redirectionType: '',
      redirectionParams: {
        browserHeaderName: '',
        redirectionUrl: '',
        browserRedirection: '',
        tournamentId: '',
        tournamentServerId: '',
        tournamentServerUrl: '',
        tournamentName: '',
        gameType: '',
        subGameType: '',
        signUpCode: '',
        inviteCode: '',
        showHeader: true,
        extraParams: {}
      }
    }
    plotlineDeepLinkItem.redirectionType = params.redirection_type
    plotlineDeepLinkItem.redirectionParams.redirectionUrl = params.redirection_url || ''
    plotlineDeepLinkItem.redirectionParams.browserHeaderName = params.browser_header_name || 'PokerBaazi'
    plotlineDeepLinkItem.redirectionParams.browserRedirection = params.external_url === '0' ? 'internal' : 'external'
    plotlineDeepLinkItem.redirectionParams.tournamentName = params.tournament_name || 'Tournament'
    plotlineDeepLinkItem.redirectionParams.tournamentId = params.tournament_id || ''
    plotlineDeepLinkItem.redirectionParams.tournamentServerId = params.server_id || ''
    plotlineDeepLinkItem.redirectionParams.tournamentServerUrl = params.server_url || ''
    plotlineDeepLinkItem.redirectionParams.gameType = params.game_type || 'CASH'
    plotlineDeepLinkItem.redirectionParams.subGameType = params.sub_game_type || '1'
    plotlineDeepLinkItem.redirectionParams.signUpCode = params.sign_up_code || ''
    plotlineDeepLinkItem.redirectionParams.inviteCode = params.invite_code || ''
    plotlineDeepLinkItem.redirectionParams.showHeader = params.show_header !== '0'
    try {
      plotlineDeepLinkItem.redirectionParams.extraParams = params.extra_params ? JSON.parse(params.extra_params) : {}
    } catch (error) {
      Logger.warn(error, params.extra_params)
    }
    if (plotlineDeepLinkItem.redirectionType) {
      // pendingDeeplink.navigationData = plotlineDeepLinkItem
      deeplinkNavigate(plotlineDeepLinkItem)
    } else {
      // Do nothing as this kind of redirection, our app does not support
      Logger.warn('This kind of redirection, our app currently does not support', params)
    }
  }
}

export const initPlotline = (navigation: any, store: any) => {
  Plotline.init(Device.plotlineKey, String(store.AuthStore.userId))
  Plotline.identify({ appType: Device.appType })
  Plotline.setPlotlineRedirectListener((keyValuePairs) => {
    if (keyValuePairs?.scroll) {
      handlePlotlineAutoScroll(store, keyValuePairs)
    } else {
      handlePlotlineDeeplink(navigation, store, keyValuePairs)
    }
  })

  Plotline.setPlotlineEventsListener((eventName, properties) => {
    const excludedEvents = ['Plotline Enabled', 'Plotline Disabled']
    if (!excludedEvents.includes(eventName)) {
      trackEventCleverTap(eventName, store.AuthStore, properties, false)
    }
  })
}

export const logoutPlotline = () => {
  Plotline.logout()
}

export const trackPlotlineScreenViewedEvent = (eventName: string) => {
  Plotline.trackPage(eventName)
}

export const trackPlotlineEvent = (eventName: string, params = {}) => {
  Plotline.track(eventName, params)
}
