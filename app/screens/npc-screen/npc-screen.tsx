import { getImage } from '@assets'
import {
  CustomImage,
  CustomLinearGradient,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  IUserData,
  LoadProgress,
  NpcItem,
  ReanimatedScrollView,
  ScreenHeaderScrollable,
  ScreenHeaderScrollableOverflow
} from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { ReactElement, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler'
import Reanimated, { runOnJS, useAnimatedRef, useScrollViewOffset, useSharedValue, withTiming } from 'react-native-reanimated'
import { tabs } from '../../navigation/npc-navigator'
import CustomNpcTabs from '../../navigation/npc-navigator/custom-npc-tabs'
import { MedalListModal } from './components/medal-list-modal/medal-list-modal.tsx'
import NpcHeader from './components/npc-header/npc-header.tsx'
import { NpcRulesModal } from './components/npc-rules-modal/npc-rules-modal.tsx'
import { NpcStateSelectModal } from './components/npc-state-select-modal/npc-state-select-modal'
import { ScoreCalculationModal } from './components/score-calculation-modal/score-calculation-modal.tsx'
import { VideoModal } from './components/video-banner/video-modal.tsx'
import { makeStyles } from './npc-screen.styles'

interface NPCScreenProps {
  route?: {
    params: {
      from: string
      goBackRoute: string
      goBackRouteParams: ObjectType
      gameListType: string
    }
  }
}

export const NpcScreen = observer((props: NPCScreenProps) => {
  const store = useStores()
  const {
    activeTab,
    scoreCalculationModalVisible,
    updateScoreCalculationModal,
    stateSelectModalVisible,
    medalList,
    setMedalList,
    isUserMedalsLoading,
    playBannerVideoUrl,
    updatePlayBannerVideoUrl,
    npcRulesModalVisible,
    updateNpcRulesModal,
    updateActiveTab
  } = store.NPCStore
  const [activeState, setActiveState] = useState(false)
  const [isLoading, setLoading] = useState(true)
  const [sliderHeight, setSliderHeight] = useState(0)

  // Add tab state
  const tabIndex = tabs().findIndex((tab) => tab.name === activeTab)
  const tabsY = useSharedValue(0)
  const translateX = useSharedValue(0)
  const SWIPE_THRESHOLD = 80 // Minimum distance to trigger tab change

  const isStateLb = tabIndex === 1
  const {
    currentUserState,
    currentUserIndia,
    selectedNpcState,
    fetchUserMedalsData,
    isLeaderboardEnded,
    updateSelectedStateId,
    stateLeaderboards,
    stateWiseLbUserList,
    indiaLbUserList
  } = store.NPCStore
  const currentUser: IUserData = isStateLb ? currentUserState : currentUserIndia
  const isCurrentUserStateSelected = currentUser?.location?.toLowerCase() === selectedNpcState?.name?.toLowerCase()

  const isKycVerified = currentUser?.isKycDone
  const showGoldenCardShadow = isStateLb || !isKycVerified || currentUser.isQualified
  const showWinAtLeast = isStateLb && isKycVerified && !currentUser.rank

  const { route } = props
  const navigation = useNavigation()
  const scrollRef = useAnimatedRef<Reanimated.ScrollView>()
  const scrollOffset = useScrollViewOffset(scrollRef)

  const { goBackRoute } = route?.params || {}
  const onBackButtonPress = (): void => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute)
    } else {
      navigation.goBack()
    }
  }

  const refreshUserList = useRef(async () => {
    setLoading(true)
    await store.NPCStore.fetchIndiaLeaderboardData()
    setLoading(false)
  }).current

  useEffect(() => {
    refreshUserList()
  }, [])

  // To reset Modal state
  useEffect(() => {
    if (!stateSelectModalVisible)
      setTimeout(() => {
        setActiveState(false)
      }, 250)
    else setActiveState(true)
  }, [stateSelectModalVisible])

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const rightComponent = (): ReactElement => (
    <CustomTouchableOpacity
      style={styles.SearchContainer}
      testID={'top-detailed-info-icon'}
      onPress={() => {
        updateNpcRulesModal(true)
        trackEventCleverTap(TRACK_EVENTS.NPC_QUESTION_MARK_CLICKED, store?.AuthStore, { screenName: activeTab })
      }}
    >
      <Icon name="header-question" color={colors.palette.white} size={20} />
    </CustomTouchableOpacity>
  )

  const renderCompleteKyc = (
    <CustomTouchableOpacity
      style={styles.KycHeaderLineContainerBorder}
      onPress={() => {
        navigation.navigate('DrawerKycWrapper')
        trackEventCleverTap(TRACK_EVENTS.NPC_KYC_BUTTON_CLICKED, store?.AuthStore, { state: currentUser?.location })
      }}
    >
      <CustomView style={styles.StateHeaderLineTextBox}>
        <CustomImage source={getImage('image_npc_gold_info')} style={styles.KycInfoIcon} />
        <CustomText style={styles.KycHeaderText}>{'Complete your KYC to get ranked'}</CustomText>
      </CustomView>
      <CustomLinearGradient
        colors={['#B68E4A', '#FFD599', '#B68E4A']}
        start={{ x: 0.1, y: 0.1 }} // Corresponds to 286 degrees
        end={{ x: 0.1, y: 0.9 }}
        style={styles.KycStateHeaderLineArrowBox}
      >
        <CustomImage
          source={getImage('image_npc_arrow_down')}
          style={styles.KycArrowIcon}
          resizeMode={'contain'}
          tintColor={colors.palette.black212}
        />
      </CustomLinearGradient>
    </CustomTouchableOpacity>
  )

  const onPressCardEventTrack = (userData: IUserData, cta: string): void => {
    const eventName = isStateLb ? TRACK_EVENTS.NPC_STATE_RANK_CARD_CLICKED : TRACK_EVENTS.NPC_PLAYER_CARD_CLICKED
    trackEventCleverTap(eventName, store?.AuthStore, {
      username: userData.username,
      total_score: userData.points,
      medals: userData.medals?.total,
      medals_bifurcation: JSON.stringify(userData.medals),
      state: userData.location,
      rank: userData.rank,
      cta: cta,
      screenName: isStateLb ? 'State Leaderboard' : 'India Leaderboard'
    })
  }

  const onUsernamePress = (userData: IUserData): void => {
    const currentRouteName = 'NpcLeaderboard'
    navigation.navigate('DrawerMyCareer', {
      initialCareerTab: 'nps',
      userId: userData.userId,
      userName: userData.username,
      from: currentRouteName,
      goBackRoute: currentRouteName
    })
    onPressCardEventTrack(userData, 'username')
  }

  const onStatePress = (userData: IUserData): void => {
    updateSelectedStateId(stateLeaderboards.find((item: { name: string }) => item?.name.toLowerCase() === userData.location.toLowerCase()))
    navigation.navigate('State Leaderboard')
    updateActiveTab(tabs()[1].name)
    onPressCardEventTrack(userData, 'state')
  }

  const data = isStateLb ? stateWiseLbUserList : indiaLbUserList
  const showBottomCurrentUser = !isKycVerified || (isStateLb ? isCurrentUserStateSelected : !!data?.length && currentUser.rank)
  const renderCurrentUserTile = (
    <NpcItem
      isStateLb={isStateLb}
      onMedalPress={(userData: IUserData) => {
        fetchUserMedalsData(userData.userId)
        onPressCardEventTrack(userData, 'points')
      }}
      onUsernamePress={onUsernamePress}
      onStatePress={onStatePress}
      item={currentUser}
      isCurrentUser
      isRenderFromBottom
      isLeaderboardEnded={isLeaderboardEnded}
    />
  )

  const tabList = tabs()

  const handleScrollToTab = (index: number) => {
    updateActiveTab(tabList[index].name)
    translateX.value = withTiming(0, { duration: 300 })
  }

  const swipeGesture = Gesture.Pan()
    .onUpdate((event) => {
      // Only allow horizontal swipes when on tab content
      if (event.y > tabsY.value) {
        translateX.value = event.translationX
      }
    })
    .onEnd((event) => {
      // If swipe distance exceeds threshold, change tab
      if (Math.abs(event.translationX) > SWIPE_THRESHOLD) {
        // Swipe left (negative translationX) to go to next tab
        if (event.translationX < 0 && tabIndex < tabList.length - 1) {
          runOnJS(handleScrollToTab)(tabIndex + 1)
        }
        // Swipe right (positive translationX) to go to previous tab
        else if (event.translationX > 0 && tabIndex > 0) {
          runOnJS(handleScrollToTab)(tabIndex - 1)
        } else {
          // Reset translation if no tab change
          translateX.value = withTiming(0, { duration: 150 })
        }
      } else {
        // Reset translation if swipe distance was not enough
        translateX.value = withTiming(0, { duration: 150 })
      }
    })

  const tabsComponent = (
    <View
      onLayout={({ nativeEvent }) => {
        tabsY.value = nativeEvent.layout.y
      }}
    >
      <Reanimated.View />
    </View>
  )

  const stickyTabsComponent = <CustomNpcTabs onTabPress={handleScrollToTab} />

  const TabContent = tabList[tabIndex].component

  const flex1 = {
    flex: 1
  }

  const renderReAnimatedView = (): ReactElement => (
    <ReanimatedScrollView ref={scrollRef} scrollEventThrottle={16}>
      <NpcHeader scrollOffset={scrollOffset} />
      {tabsComponent}
      <CustomNpcTabs onTabPress={handleScrollToTab} />
      <Reanimated.View style={{ transform: [{ translateX }] }}>
        <TabContent sliderHeight={sliderHeight} />
      </Reanimated.View>
    </ReanimatedScrollView>
  )

  const renderTabView = (): ReactElement => {
    if (Device.isAndroid) {
      return <View>{renderReAnimatedView()}</View>
    } else {
      return <GestureDetector gesture={swipeGesture}>{renderReAnimatedView()}</GestureDetector>
    }
  }

  const isIndiaLeaderBoard = tabList[0].name === activeTab

  return (
    <GestureHandlerRootView style={flex1}>
      <CustomView style={styles.Container}>
        <ScreenHeaderScrollableOverflow scrollY={scrollOffset} />
        {renderTabView()}
        <ScoreCalculationModal
          scoreCalculationModalVisible={scoreCalculationModalVisible}
          updateScoreCalculationModal={updateScoreCalculationModal}
        />
        <MedalListModal medalList={medalList} setMedalList={setMedalList} />
        <NpcRulesModal npcRulesModalVisible={npcRulesModalVisible} updateNpcRulesModal={updateNpcRulesModal} />
        {activeState && <NpcStateSelectModal />}
        {((isLoading && isIndiaLeaderBoard) || isUserMedalsLoading) && <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />}
        <VideoModal playBannerVideoUrl={playBannerVideoUrl} updatePlayBannerVideoUrl={updatePlayBannerVideoUrl} />
        <ScreenHeaderScrollable
          scrollY={scrollOffset}
          titleStyle={styles.HeaderTitle}
          title={'National Poker Champion'}
          dividerOffset={250}
          rightComponent={rightComponent()}
          onBackButtonPress={onBackButtonPress}
          stickyTabs={stickyTabsComponent}
          fadeTitleOnScroll={true}
        />
        {showBottomCurrentUser && (
          <CustomLinearGradient
            colors={['rgba(0, 0, 0, 0)', showGoldenCardShadow ? '#2C2212' : '#4E4E4E']}
            locations={[0, 0.3137]}
            start={{ x: 0.5, y: showGoldenCardShadow ? -0.1471 : -0.0171 }}
            end={{ x: 0.5, y: 1 }}
            style={[styles.BottomRowGradient, showWinAtLeast && styles.BottomRowGradientWithWinText]}
            onLayout={({ nativeEvent }) => setSliderHeight(nativeEvent.layout.height)}
          >
            {showWinAtLeast && (
              <CustomView style={styles.WinAtLeastView}>
                <CustomText style={styles.WinAtLeastText}>Win at least 1 medal to get ranked.</CustomText>
              </CustomView>
            )}
            {isKycVerified ? renderCurrentUserTile : renderCompleteKyc}
          </CustomLinearGradient>
        )}
      </CustomView>
    </GestureHandlerRootView>
  )
})
