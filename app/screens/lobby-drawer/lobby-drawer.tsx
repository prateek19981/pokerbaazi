import { SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'

import {
  CustomImage,
  CustomImageBackground,
  CustomLinearGradient,
  CustomPlotlineWidget,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  IconAvatar,
  IconFooter,
  PoyLeaderboardDrawerTile,
  ProfileDrawerTileV2,
  SwipeModal
} from '@components'
import { config } from '@config'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import {
  deeplinkNavigate,
  Device,
  images,
  IS_HERMES,
  PACK_VERSION,
  REDIRECTION_TYPE,
  TRACK_EVENTS,
  trackCustomEventFirebase,
  trackEventCleverTap,
  trackPokerSchoolEvent
} from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useRef } from 'react'
import { View } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import HandHistoryIcon from './assets/hand-history.svg'
import NPSDrawer from './assets/nps-drawer.svg'
import SettingsIcon from './assets/settings-icon.svg'
import { SocialMediaIcons } from './components/social-media-icons'
import { LobbyDrawerProps } from './lobby-drawer.props'
import { makeStyles } from './lobby-drawer.styles'
import { MSITE_PAGES } from '../m-site/m-site-pages'
import { getImage } from '@assets'

export const LobbyDrawer = observer((props: LobbyDrawerProps) => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const drawerRef = useRef<SwipeModalRef>(null)

  const { avatarImage, userNickname, activeAvatar, avatarExternalImage } = store.AuthStore

  const { isUsernameChangeAllowed, showTournamentLeaderboard, reKycStatus } = store.UserStore
  const { isDrawerOpen } = store.AppStateStore
  const { missionsCount, activeMissions } = store.MissionsStore
  const { isMissionAssignedInLifetime } = activeMissions || {}
  const { missionsEnabled = false } = store.AppStaticConfigStore?.missionsConfig || {}
  const { isSplashEnabled = false } = store.AppStaticConfigStore?.gameTableConfig?.splashThePotConfigs || {}
  const { isEvCashoutEnabled } = store?.AppStaticConfigStore.evCashoutConfig || {}
  const ptp = store.AppStaticConfigStore?.pokerTeamProConfig || {}
  const isMoneymakerEnabled = store?.AppStaticConfigStore.moneyMakerConfig.enabled
  const { currentUser } = store.PoyLeaderboardStore
  const { aicMemberData } = store.AICStore
  const { isAicEnabled } = store.AppStaticConfigStore.aicConfig

  const aicLinearGradient = [colors.palette.brown200, colors.palette.orange61]
  const WrapperComponent = aicMemberData?.aicActiveMember ? CustomLinearGradient : CustomView

  const onModalHide = useRef(() => {
    store.AppStateStore.closeAppDrawer()
  }).current

  const closeDrawer = useRef(() => {
    drawerRef.current?.hide()
  }).current

  const onPressLogout = useRef(() => {
    closeDrawer()
    Device.isSchool && trackPokerSchoolEvent(TRACK_EVENTS.HAMBURGER_MENU_CLICKED, store.AuthStore, { hamburger_menu_options: 'logout' })
    store.AuthStore.logout()
  }).current

  const handleEditIconPress = useRef(() => navigation.navigate('DrawerMyInfo')).current

  const onPressNavigateToScreen = useRef((screen: string, params = {}) => {
    closeDrawer()
    trackEventCleverTap(TRACK_EVENTS.DRAWER_OPTION_CLICKED, store.AuthStore, { screen }, true)
    screen && navigation.navigate(screen, params)
  }).current

  const onAvatarPress = useRef(() => {
    onPressNavigateToScreen('DrawerMyInfo', { goBackRoute: null })
    Device.isSchool && trackPokerSchoolEvent(TRACK_EVENTS.PROFILE_CLICKED, store.AuthStore)
  }).current

  const onChatWithUsPress = useRef(() => {
    closeDrawer()
    deeplinkNavigate({ redirectionType: REDIRECTION_TYPE.CHAT_BOT })
  }).current

  const openDebugModal = useRef(() => {
    store.DebuggerStore.setShowDebugModal(true)
  }).current

  const onHandHistoryPress = useRef(() => {
    trackCustomEventFirebase(TRACK_EVENTS.MY_PROFILE_HAND_HISTORY_CLICK, store.AuthStore)
    onPressNavigateToScreen('DrawerHandHistory')
  }).current

  const onEvCashoutPress = useRef(() => {
    closeDrawer()
    onPressNavigateToScreen('MSite', { mSiteFileName: MSITE_PAGES.EV_CASHOUT_NEW_USER })
  }).current

  const onMoneyMakerPress = useRef(() => {
    trackCustomEventFirebase(TRACK_EVENTS.MONEY_MAKER_DRAWER_CLICKED, store.AuthStore)
    onPressNavigateToScreen('MoneyMaker', { showBackButton: true })
  }).current

  const onPressHowToPlay = useRef(() => navigation.navigate('TutorialStartScreen')).current

  if (!isDrawerOpen) {
    return null
  }

  return (
    <SwipeModal
      ref={drawerRef}
      horizontal={true}
      animationOffset={-150}
      animationInDuration={250}
      animationOutDuration={250}
      slideDirection={'left'}
      isVisible={isDrawerOpen}
      onBackdropPress={closeDrawer}
      onModalHide={onModalHide}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      tag={'DrawerModal'}
    >
      <View style={styles.Container}>
        <WrapperComponent colors={aicLinearGradient} useAngle={true} angle={99} style={styles.UserInfoContainer}  start={{ x: 0.2, y: 0 }} end={{ x: 1, y: 1 }} locations={[0.2756, 1]}>
          <CustomImageBackground source={aicMemberData?.aicActiveMember ? getImage('image_aic_drawer_bg') : null} resizeMode='stretch' style={styles.UserBgImageContainer}>
            <CustomTouchableOpacity style={styles.UserInfoContainerTouchable} onPress={onAvatarPress}>
              <CustomView>
                <IconAvatar
                  style={[styles.AvatarImage, aicMemberData?.aicActiveMember && styles.AvatarAicImage]}
                  icon={avatarImage}
                  activeAvatar={activeAvatar}
                  avatarExternalImage={avatarExternalImage}
                  showAic={aicMemberData?.aicActiveMember}
                />
                {(isUsernameChangeAllowed || reKycStatus) && <View style={styles.UpdateUsernameNudge} />}
              </CustomView>
              <View style={styles.UserDetails}>
                <CustomText ellipsizeMode={'tail'} numberOfLines={1} style={styles.UserNickname}>
                  {userNickname}
                </CustomText>
                {isUsernameChangeAllowed
                  ? (
                    <CustomTouchableOpacity activeOpacity={0.9} onPress={handleEditIconPress} style={styles.EditUsernameContainer}>
                      <CustomText ellipsizeMode={'tail'} numberOfLines={1} style={[styles.UserNickname, styles.EditUsernameText]}>
                        Edit Username
                      </CustomText>
                      <CustomImage source={images.edit_icon} style={styles.EditUsernameIcon} />
                    </CustomTouchableOpacity>
                  )
                  : (
                    <CustomText ellipsizeMode={'tail'} numberOfLines={1} style={[styles.UserNickname, styles.UserNicknameProfile]}>
                      Profile Information
                    </CustomText>
                  )}
              </View>
              <View style={styles.ProfileArrow}>
                <Icon name={'more-arrow'} size={16} color={colors.palette.white} />
              </View>
            </CustomTouchableOpacity>
            <CustomPlotlineWidget testID={'lobby_drawer_poy_top'} />
            <PoyLeaderboardDrawerTile
              rank={currentUser?.rank}
              points={currentUser?.points}
              rankJump={currentUser?.rankJump}
              scoreJump={currentUser?.scoreJump}
              onPressViewDetail={() => onPressNavigateToScreen('PoyLeaderboard')}
              leaderboardNavigation={() => onPressNavigateToScreen('PoyLeaderboardInfo')}
              isAicMember={aicMemberData?.aicActiveMember}
            />
            <CustomPlotlineWidget testID={'lobby_drawer_poy_bottom'} />
            {aicMemberData?.aicActiveMember && <CustomImage source={getImage('image_aic_transparent')} style={styles.AicTransparentImage} />}
          </CustomImageBackground>
        </WrapperComponent>
        <View style={styles.Divider} />
        <ScrollView showsVerticalScrollIndicator={false} {...props}>
          <ProfileDrawerTileV2 onPress={() => onPressNavigateToScreen('PersonalisedTargetV2', { goBackRoute: null })} />
          {Device.isFull && (
            <CustomTouchableOpacity
              testID={'lobby-drawer-cashier'}
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('Cashier')}
            >
              <Icon name={'lobby-drawer-cashier'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>Wallet</CustomText>
            </CustomTouchableOpacity>
          )}

          {Device.isFull && (
            <CustomTouchableOpacity testID="lobby-drawer-hand-history" style={styles.Button} onPress={onHandHistoryPress}>
              <HandHistoryIcon fill={colors.inverseBlackWhiteColor} />
              <CustomText style={styles.MenuItemText}>Game History</CustomText>
            </CustomTouchableOpacity>
          )}
          {
            Device.isFull && isEvCashoutEnabled
              ? (
                <CustomTouchableOpacity style={styles.Button} onPress={onEvCashoutPress}>
                  <Icon name={'ev-cashout'} size={20}  />
                  <CustomText style={styles.MenuItemText}>EV Cashout</CustomText>
                </CustomTouchableOpacity>
              )
              : null
          }

          {Device.isFull && isMoneymakerEnabled && (
            <CustomTouchableOpacity testID="lobby-drawer-money-maker" style={styles.Button} onPress={onMoneyMakerPress}>
              <Icon name={'money-maker'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>The MoneyMaker</CustomText>
            </CustomTouchableOpacity>
          )}

          {Device.isFull && (
            <CustomTouchableOpacity
              testID={'lobby-drawer-bad-beat-counter'}
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('BadBeatCounter')}
            >
              <Icon name={'bad-beat-counter-outline'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>Bad Beat Counter</CustomText>
            </CustomTouchableOpacity>
          )}
          {Device.isFull && (
            <CustomTouchableOpacity
              testID="lobby-drawer-deposit-offers"
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('CashierOffers')}
            >
              <Icon name={'lobby-drawer-promotion'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>Deposit Offers</CustomText>
            </CustomTouchableOpacity>
          )}
          {Device.isFull && store.AppStaticConfigStore?.pokershotConfig?.pokerShotsInDrawerEnabled && (
            <CustomTouchableOpacity
              testID="lobby-drawer-pokershorts"
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('PokerShots')}
            >
              <Icon name={'footer-poker-shots-inactive'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>Pokershots</CustomText>
            </CustomTouchableOpacity>
          )}
          {Device.isFull && (
            <CustomTouchableOpacity
              testID={'lobby-drawer-winners'}
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('DrawerWinners')}
            >
              <Icon name={'footer-winners-inactive'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>Winners</CustomText>
            </CustomTouchableOpacity>
          )}
          {Device.isFull && (aicMemberData?.aicMember || isAicEnabled) && (
            <CustomTouchableOpacity
              testID={'lobby-drawer-winners'}
              style={styles.Button}
              onPress={() => onPressNavigateToScreen(aicMemberData?.aicActiveMember ? 'AICDashboard' : 'AICScreen')}
            >
              <CustomImage source={getImage('image_aic_drawer_icon')} style={styles.AicIcon} />
              <CustomText style={styles.MenuItemText}>ALL-IN CLUB</CustomText>
            </CustomTouchableOpacity>
          )}
          {Device.isFull && store.AppStaticConfigStore?.npsUserConfig?.enabled
            ? (<CustomTouchableOpacity testID={'lobby-drawer-nps'} style={styles.Button} onPress={() => onPressNavigateToScreen('NpsHomeScreen')}>
              <CustomView style={styles.NPSContainer}>
                <NPSDrawer width={20} height={20} />
                <CustomText style={styles.NPSSubtitle}>NPS</CustomText>
              </CustomView>
              <CustomText style={styles.MenuItemText}>National Poker Series 2025</CustomText>
            </CustomTouchableOpacity>)
            : null}
          {Device.isFull && store.AppStaticConfigStore?.npsUserConfig?.winnersEnabled && (
            <CustomTouchableOpacity
              testID={'lobby-drawer-nps-daily-winners'}
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('NPSDailyWinners')}
            >
              <CustomView style={styles.NPSContainer}>
                <NPSDrawer width={20} height={20} />
                <CustomText style={styles.NPSSubtitle}>NPS</CustomText>
              </CustomView>
              <CustomText style={styles.MenuItemText}>NPS Daily Winners</CustomText>
            </CustomTouchableOpacity>
          )}
          {Device.isFull && store.AppStaticConfigStore?.tournamentWinnersConfig?.enabled && (
            <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('TournamentWinners')}>
              <Icon name={'ipm-winners'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>IPM Winners</CustomText>
            </CustomTouchableOpacity>
          )}

          {Device.isFull && store.AppStaticConfigStore?.goatTournamentWinnersConfig?.enabled && (
            <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('GoatWinners')}>
              <Icon name={'goat-winners'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>G.O.A.T. Winners</CustomText>
            </CustomTouchableOpacity>
          )}
          {Device.isFull && store.AppStaticConfigStore?.winnersModuleConfig?.enabled && (
            <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('Winners')}>
              <Icon name={store.AppStaticConfigStore?.winnersModuleConfig?.lobbyInngress?.ingressIcon} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>{store.AppStaticConfigStore?.winnersModuleConfig?.lobbyInngress?.ingressText}</CustomText>
            </CustomTouchableOpacity>
          )}
          {Device.isTest && (
            <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('TrophyAndCabinet')}>
              <Icon name={'leader-boards'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>Awards and trophy</CustomText>
            </CustomTouchableOpacity>
          )}
          {Device.isFull && (
            <CustomTouchableOpacity
              testID={'lobby-drawer-winners'}
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('DrawerMyCareer', { from: 'HomeDrawer' })}
            >
              <Icon name={'lobby-drawer-my-career'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>My Career</CustomText>
            </CustomTouchableOpacity>
          )}
          {Device.isFull && ptp.enabled && (
            <CustomTouchableOpacity
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('BrowserView', { uri: ptp.link, title: 'Team Pro', showHeader: ptp.showHeader })}
            >
              <Icon name={'team-pro'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>PokerBaazi Team Pro</CustomText>
            </CustomTouchableOpacity>
          )}
          {Device.isFull && (
            <CustomTouchableOpacity
              testID={'lobby-drawer-raf'}
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('ReferralStack')}
            >
              <Icon name={'refer-friends-outline'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>Refer a Friend</CustomText>
            </CustomTouchableOpacity>
          )}
          {missionsEnabled && isMissionAssignedInLifetime && Device.isFull
            ? (
              <CustomTouchableOpacity
                testID={'lobby-drawer-mission-marathon'}
                style={styles.Button}
                onPress={() => onPressNavigateToScreen('Missions')}
              >
                <CustomImage source={isDark ? images?.image_mission_dart_light : images?.image_mission_dart} style={styles.MissionIcon} />
                <CustomText style={styles.MenuItemText}>Task Reward</CustomText>
                {missionsCount > 0 && (
                  <CustomView style={styles.MissionsCountContainer}>
                    <CustomText style={styles.MissionsCount}>{missionsCount}</CustomText>
                  </CustomView>
                )}
              </CustomTouchableOpacity>
            )
            : null}
          {Device.isFull && (
            <CustomTouchableOpacity
              testID={'lobby-drawer-my-tickets'}
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('DrawerMyTickets')}
            >
              <Icon name={'lobby-drawer-my-tickets'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>My Tickets</CustomText>
            </CustomTouchableOpacity>
          )}
          {Device.isFull && (
            <CustomTouchableOpacity
              testID="lobby-drawer-cash-leaderboards"
              style={styles.Button}
              onPress={() => {
                trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_BUTTON_CLICKED, store.AuthStore, { via: 'hamburger', source: 'cash' }, true)
                onPressNavigateToScreen('Leaderboards', { goBackRoute: null, goBackRouteParams: null })
              }}
            >
              <Icon name={'cash-leaderboard-outline'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>Cash Leaderboards</CustomText>
            </CustomTouchableOpacity>
          )}
          {Device.isFull && isSplashEnabled && (
            <CustomTouchableOpacity
              testID="lobby-drawer-splash-winners"
              style={styles.Button}
              onPress={() => {
                trackEventCleverTap(TRACK_EVENTS.STP_WINNERS_CLICKED, store.AuthStore, { via: 'lobby' }, true)
                onPressNavigateToScreen('SplashHandSection', { goBackRoute: null, goBackRouteParams: null })
              }}
            >
              <Icon name={'treasure-rupee'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>Splash Winners</CustomText>
            </CustomTouchableOpacity>
          )}
          {Device.isFull && showTournamentLeaderboard && (
            <CustomTouchableOpacity
              testID="lobby-drawer-tournament-leaderboards"
              style={styles.Button}
              onPress={() => {
                trackEventCleverTap(
                  TRACK_EVENTS.LEADERBOARD_BUTTON_CLICKED,
                  store.AuthStore,
                  { via: 'hamburger', source: 'tournament' },
                  true
                )
                onPressNavigateToScreen('TournamentLeaderboard', { listType: 'TournamentLeaderboard' })
              }}
            >
              <Icon name={'tournament-leaderboard'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>Tournament Leaderboards</CustomText>
            </CustomTouchableOpacity>
          )}
          {Device.isFull && store.AppStaticConfigStore.specialSeriesConfig.specialSeriesEnabled && (
            <CustomTouchableOpacity
              testID={'lobby-drawer-special-series-winners'}
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('LobbyWinners')}
            >
              <IconFooter icon={'footer-winners'} active={isDark} />
              <CustomText style={styles.MenuItemText}>Winners</CustomText>
            </CustomTouchableOpacity>
          )}
          {Device.isSchool && (
            <>
              {/* TODO: revert when require cashier in school */}
              {/* <CustomTouchableOpacity */}
              {/*  style={styles.Button} */}
              {/*  onPress={() => onPressNavigateToScreen('Cashier')} */}
              {/* > */}
              {/*  <Icon name={'footer-cashier-inactive'} size={20} style={styles.MenuIconColor} /> */}
              {/*  <CustomText style={styles.MenuItemText}>Cashier</CustomText> */}
              {/* </CustomTouchableOpacity> */}
              <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('PokerSchoolCourses')}>
                <Icon name={'footer-courses-inactive'} size={20} style={styles.MenuIconColor} />
                <CustomText style={styles.MenuItemText}>Courses</CustomText>
              </CustomTouchableOpacity>
              <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('PokerSchoolFeeds')}>
                <Icon name={'footer-feeds-inactive'} size={20} style={styles.MenuIconColor} />
                <CustomText style={styles.MenuItemText}>Video Feed</CustomText>
              </CustomTouchableOpacity>
              <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('PokerSchoolLearning')}>
                <Icon name={'footer-learning-inactive'} size={20} style={styles.MenuIconColor} />
                <CustomText style={styles.MenuItemText}>My Learning</CustomText>
              </CustomTouchableOpacity>
            </>
          )}
          <CustomTouchableOpacity
            testID={'lobby-drawer-certificate'}
            style={styles.Button}
            onPress={() => onPressNavigateToScreen('BrowserView', { uri: config.RNG_CERTIFICATIONS, title: 'RNG Certificate' })}
          >
            <Icon name={'certificate'} size={20} style={styles.MenuIconColor} />
            <CustomText style={styles.MenuItemText}>RNG Certificate</CustomText>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity
            testID={'lobby-drawer-fair-play'}
            style={styles.Button}
            onPress={() =>
              onPressNavigateToScreen('BrowserView', { uri: config.BAAZI_FAIR_PLAY, title: 'Baazi Fair Play', showHeader: false })
            }
          >
            <Icon name={'fair-play'} size={20} style={styles.MenuIconColor} />
            <CustomText style={styles.MenuItemText}>Baazi Fair Play</CustomText>
          </CustomTouchableOpacity>
          {(Device.isFree || Device.isFull) && (
            <CustomTouchableOpacity
              testID={'lobby-drawer-setting-and-more'}
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('More')}
            >
              <SettingsIcon width={20} height={20} fill={colors.inverseBlackWhiteColor} />
              <CustomText style={styles.MenuItemText}>{'Settings & More'}</CustomText>
            </CustomTouchableOpacity>
          )}
          {Device.isFree && (
            <CustomTouchableOpacity style={styles.Button} onPress={onPressHowToPlay}>
              <Icon name={'table-hands'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>How To Play Poker</CustomText>
            </CustomTouchableOpacity>
          )}
          {(Device.isFree || Device.isSchool) && (
            <CustomTouchableOpacity
              style={styles.Button}
              onPress={() =>
                onPressNavigateToScreen('BrowserView', {
                  uri: config.TERMS_OF_USE_FREE,
                  title: 'Terms of Use'
                })
              }
            >
              <Icon name={'more-terms'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>Terms of Use</CustomText>
            </CustomTouchableOpacity>
          )}

          <CustomTouchableOpacity testID={'lobby-drawer-logout'} style={styles.Button} onPress={onPressLogout}>
            <Icon name={'table-drawer-exit'} size={20} style={styles.MenuIconColor} />
            <CustomText style={styles.MenuItemText}>Logout</CustomText>
          </CustomTouchableOpacity>
        </ScrollView>

        <SocialMediaIcons />

        <CustomTouchableOpacity style={styles.HelpContainer} onPress={onChatWithUsPress}>
          {!Device.isFree
            ? (
              <View testID="lobby-drawer-chat-with-us" style={styles.HelpIconText}>
                <Icon name={'lobby-drawer-help-desk'} size={20} style={styles.MenuIconColor} />
                <CustomText style={styles.HelpText}>Chat with us</CustomText>
                <Icon style={styles.HelpArrow} name={'more-arrow'} size={10} />
              </View>
            )
            : (
              <></>
            )}
          <CustomTouchableOpacity style={styles.AppVersionContainer} onPress={openDebugModal} disabled={Device.isRelease}>
            <CustomText style={styles.AppVersionText}>App Version: {PACK_VERSION}</CustomText>
            {Device.isIOS && (
              <View style={styles.AppVersionLogoContainer}>
                <CustomImage style={styles.AppVersionLogo} source={images.image_ios_logo} contentFit={'contain'} />
              </View>
            )}
            {Device.isAndroid && (
              <View style={styles.AppVersionLogoContainer}>
                <CustomImage style={styles.AppVersionLogo} source={images.image_android_logo} contentFit={'contain'} />
              </View>
            )}
            {!Device.isRelease && IS_HERMES && (
              <View style={styles.AppVersionLogoContainer}>
                <CustomImage style={styles.AppVersionLogo} source={images.image_hermes_logo} contentFit={'contain'} />
              </View>
            )}
            {!Device.isRelease && (
              <View style={styles.AppVersionLogoContainer}>
                <CustomImage style={styles.AppVersionLogo} source={images.image_bug} contentFit={'contain'} />
              </View>
            )}
          </CustomTouchableOpacity>
        </CustomTouchableOpacity>
      </View>
    </SwipeModal>
  )
})
