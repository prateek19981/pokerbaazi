import { Device, getTabOptions, schoolTabBarListeners } from '@utils'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import React, { JSX, useEffect, useMemo, useRef } from 'react'
import {
  ActiveTableBadge,
  AppBlockModal,
  BannerModal,
  IOGEAuthorizationRef,
  OGEAuthorization,
  ScreenBlockerNew,
  UsernameUpdateConfirmationModal,
  UsernameUpdateModal,
  VideoHome
} from '@components'
import { StatusBar } from 'react-native'
import * as Screens from '@screens'
import * as styles from '../app-navigator/app-navigator.styles'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { FooterTabsSchool } from '@constants'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { getScreen } from '@screens'

const LobbySchoolStack = createNativeStackNavigator()
const LobbySchoolTabs = createBottomTabNavigator()

const LobbySchoolTabsNavigator = !Device.isSchool
  ? null
  : (props: ObjectType): JSX.Element => (
    <>
      <LobbySchoolTabs.Navigator{...props} screenOptions={styles.schoolTabBarOptions} safeAreaInsets={styles.safeAreaInsets} backBehavior={'history'}>
        <LobbySchoolTabs.Screen name="PokerSchoolHome" getComponent={() => getScreen('PokerSchoolHome')} options={getTabOptions(FooterTabsSchool.Home, null)} listeners={() => schoolTabBarListeners('Home')} />
        <LobbySchoolTabs.Screen name="PokerSchoolCourses" getComponent={() => getScreen('PokerSchoolCourses')} options={getTabOptions(FooterTabsSchool.Courses, null)} listeners={() => schoolTabBarListeners('Courses')} />
        <LobbySchoolTabs.Screen name="HomePracticeGames" initialParams={{ from: 'Tab Navigator' }} getComponent={() => Screens.HomePracticeGames} options={getTabOptions(FooterTabsSchool.PracticeGames, null)} listeners={() => schoolTabBarListeners('Free Games')} />
        <LobbySchoolTabs.Screen name="PokerSchoolLearning" getComponent={() => getScreen('PokerSchoolLearning')} options={getTabOptions(FooterTabsSchool.Learning, null)} listeners={() => schoolTabBarListeners('MyLearning')} />
        <LobbySchoolTabs.Screen name="PokerSchoolFeeds" getComponent={() => getScreen('PokerSchoolFeeds')} options={getTabOptions(FooterTabsSchool.Feeds, null)} listeners={() => schoolTabBarListeners('Feeds')} />
      </LobbySchoolTabs.Navigator>
      <Screens.LobbyDrawer />
    </>
  )

export const LobbyStackNavigatorSchool = !Device.isSchool ? null : observer((props) => {
  const store = useStores()
  const blockerRef = useRef(null)
  const blockerLobbyRef = useRef<IOGEAuthorizationRef>(null)

  const show = useRef(() => {
    blockerLobbyRef.current?.setIsBlockerVisible(true)
  }).current

  const hide = useRef(() => {
    blockerLobbyRef.current?.setIsBlockerVisible(false)
  }).current

  const WelcomeTutorial = useMemo(() => {
    if (store.AppStaticConfigStore.tutorialEnableConfig?.enableTutorial && store.AuthStore.tutorialShow) {
      return (
        <LobbySchoolStack.Group>
          <LobbySchoolStack.Screen name="WelcomeUser" getComponent={() => getScreen('WelcomeUser')} options={styles.mainScreenConfig} />
          <LobbySchoolStack.Screen name="LoadingExperience" getComponent={() => getScreen('LoadingExperience')} options={{ ...styles.fadeScreenConfig, ...styles.disableGestureConfig }} />
        </LobbySchoolStack.Group>
      )
    }
    return null
  }, [store.AppStaticConfigStore.tutorialEnableConfig?.enableTutorial, store.AuthStore.tutorialShow])

  useEffect(() => {
    if ((store.isTableOpening || store.CashierStore.practiceGameAutoJoinLoader) && store.lobbyConnector?.isConnected) {
      blockerRef.current?.show('Initializing...')
    } else if (!store.isTableOpening && !store.CashierStore.practiceGameAutoJoinLoader && store.lobbyConnector?.isConnected) {
      setTimeout(blockerRef.current?.hide, 200)
    }
  }, [store.isTableOpening, store.CashierStore.practiceGameAutoJoinLoader, store.lobbyConnector?.isConnected])

  useEffect(() => {
    if (store.lobbyConnector) {
      store.lobbyConnector.on('connected', hide)
      store.lobbyConnector.on('disconnect', show)
      store.lobbyConnector.isConnected && hide()
    }

    return () => {
      if (store.lobbyConnector) {
        store.lobbyConnector.off('connected', hide)
        store.lobbyConnector.off('disconnect', show)
      }
    }
  }, [store.lobbyConnector])

  return (
    <>
      <StatusBar barStyle={'light-content'} translucent={true} animated={true} hidden={Device.isAndroid} networkActivityIndicatorVisible={true} />
      <LobbySchoolStack.Navigator screenOptions={{ headerShown: false }} {...props}>
        {WelcomeTutorial}
        <LobbySchoolStack.Screen name="LobbyNavigator" getComponent={() => LobbySchoolTabsNavigator} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="DrawerMyInfo" getComponent={() => Screens.DrawerMyInfo} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="DrawerUpdateUserAvatar" getComponent={() => Screens.DrawerUpdateUserAvatar} options={styles.baseModalConfig} />
        <LobbySchoolStack.Screen name="DrawerAccountSecurity" getComponent={() => Screens.DrawerAccountSecurity} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="DrawerChangePassword" getComponent={() => Screens.DrawerChangePassword} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="PokerSchoolIndividualCourse" getComponent={() => getScreen('PokerSchoolIndividualCourse')} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="PokerSchoolChapter" getComponent={() => getScreen('PokerSchoolChapter')} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="PokerSchoolVideoPlayer" getComponent={() => getScreen('PokerSchoolVideoPlayer')} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="PokerSchoolFreeLessons" getComponent={() => getScreen('PokerSchoolFreeLessons')} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="PokerSchoolQuestionnaire" getComponent={() => getScreen('PokerSchoolQuestionnaire')} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="PokerSchoolScores" getComponent={() => getScreen('PokerSchoolScores')} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="PokerSchoolFreeQuizzes" getComponent={() => getScreen('PokerSchoolFreeQuizzes')} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="PokerSchoolThankYou" getComponent={() => getScreen('PokerSchoolThankYou')} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="BrowserView" getComponent={() => getScreen('BrowserView')} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="FantasyGameView" getComponent={() => Screens.FantasyGameView} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="HomeCashGamesItemModal" getComponent={() => Screens.HomeCashGamesItemModal} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="HomeTourneyBlindsModal" getComponent={() => Screens.HomeTourneyBlindsModal} options={styles.baseModalConfig} />
        <LobbySchoolStack.Screen name="HomeTourneyBlindsModalV2" getComponent={() => getScreen('HomeTourneyBlindsModalV2')} options={styles.baseModalConfig} />
        <LobbySchoolStack.Screen name="HomeCashGames" getComponent={() => Screens.HomeCashGames} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="HomeCashGamesSuperHoldem" getComponent={() => Screens.HomeCashGamesSuperHoldem} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="HomeCashGamesBombPot" getComponent={() => Screens.HomeCashGamesBombPot} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="HomeCashGamesAof" getComponent={() => Screens.HomeCashGamesAof} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="HomeCashGamesFlash" getComponent={() => Screens.HomeCashGamesFlash} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="HomeTourney" getComponent={() => Screens.HomeTourney} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="HomeTourneyDetails" getComponent={() => Screens.HomeTourneyDetails} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="HomeTourneyDetailsV2" getComponent={() => getScreen('HomeTourneyDetailsV2')} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="TourneySatelliteListing" getComponent={() => Screens.TourneySatelliteListing} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="HomeTourneyRegistered" getComponent={() => Screens.HomeTourneyRegistered} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="AppSettingsTheme" getComponent={() => Screens.AppSettingsTheme} options={styles.baseModalConfig} />
        {/* <LobbySchoolStack.Screen name='AppSettingsGame' getComponent={() => Screens.AppSettingsGame} options={styles.baseModalConfig}/> */}
        <LobbySchoolStack.Screen name="AppSettingsUpdates" getComponent={() => Screens.AppSettingsUpdates} options={styles.baseModalConfig} />
        <LobbySchoolStack.Screen name="Cashier" getComponent={() => Screens.CashierMain} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="DrawerKycWrapper" getComponent={() => Screens.DrawerHyperKyc} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="TutorialStartScreen" getComponent={() => Screens.TutorialStartScreen} options={styles.mainScreenConfig}/>
        <LobbySchoolStack.Screen name="SelfExclusion" getComponent={() => Screens.SelfExclusion} options={styles.mainScreenConfig}/>
      </LobbySchoolStack.Navigator>
      <ActiveTableBadge />
      {/* Uncomment next line for badge module */}
      {/* <PokerSchoolWelcomeModal/> */}
      <AppBlockModal />
      <BannerModal />
      <UsernameUpdateModal />
      <UsernameUpdateConfirmationModal />
      <ScreenBlockerNew defaultVisible={false} ref={blockerRef} />
      <OGEAuthorization ref={blockerLobbyRef} />
      <Screens.PokerSetTables />
      <VideoHome />
    </>
  )
})
