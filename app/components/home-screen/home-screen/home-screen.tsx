import React, { FunctionComponent, memo, useRef } from 'react'
import { Animated, NativeScrollEvent, NativeSyntheticEvent, RefreshControl, ScrollView, View } from 'react-native'
import { useTheme } from '@theme'
import { makeStyles } from './home-screen.styles'
import { HomeScreenSection } from '../home-screen-section/home-screen-section'
import { ScrollToTopButton } from '../../scroll-to-top-button'

export interface HomeScreenProps {
  isRefreshing: boolean
  onRefresh: FunctionType
  homeConfig: any
  recentlyPlayedCashGames: any
  navigateTo: FunctionType
  isM0M3User: boolean
  isUsernameChangeAllowed: boolean
  userNickname: boolean
  bannerStore: any
  isHomeScreenLoaded: boolean
  showFtdTile: boolean
  appLanguage: any
  isNudgeVisible?: boolean
}

const SCROLL_THRESHOLD = 300

const HomeScreenComponent: FunctionComponent<HomeScreenProps> = (props) => {
  const {
    isRefreshing,
    onRefresh,
    homeConfig,
    recentlyPlayedCashGames,
    navigateTo,
    isM0M3User,
    isUsernameChangeAllowed,
    userNickname,
    bannerStore,
    isHomeScreenLoaded = false,
    showFtdTile = false,
    appLanguage,
    isNudgeVisible = false
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const animatedScrollButtonScale = useRef(new Animated.Value(0)).current
  const homeScrollRef = useRef(null)
  const isScrollToTopVisible = useRef(false)

  const renderSection = (section, index) => {
    return (
      <HomeScreenSection
        section={section}
        sectionIndex={index}
        homeConfig={homeConfig}
        recentlyPlayedCashGames={recentlyPlayedCashGames}
        navigateTo={navigateTo}
        isM0M3User={isM0M3User}
        isUsernameChangeAllowed={isUsernameChangeAllowed}
        userNickname={userNickname}
        bannerStore={bannerStore}
        isHomeScreenLoaded={isHomeScreenLoaded}
        showFtdTile={showFtdTile}
        appLanguage={appLanguage}
        key={`section-${section.key}-${index}`}
      />
    )
  }

  const onScrollListener = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const showScrollToTop = e?.nativeEvent?.contentOffset?.y > SCROLL_THRESHOLD
    if (showScrollToTop !== isScrollToTopVisible.current) {
      isScrollToTopVisible.current = showScrollToTop
      Animated.timing(animatedScrollButtonScale, {
        toValue: showScrollToTop ? 1 : 0,
        useNativeDriver: true,
        duration: 200,
      }).start()
    }
  }

  return (
    <>
      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />}
        ref={homeScrollRef}
        scrollEventThrottle={16}
        onScroll={onScrollListener}
      >
        <View style={styles.SectionParentContainer}>{homeConfig.sections.map(renderSection)}</View>
      </ScrollView>
      <ScrollToTopButton
        scrollRef={homeScrollRef}
        scrollScale={animatedScrollButtonScale}
        useBlurViewForIOS={true}
        containerStyle={isNudgeVisible ? { bottom: 140 } : {}}
      />
    </>
  )
}

export const HomeScreen = memo(HomeScreenComponent)
