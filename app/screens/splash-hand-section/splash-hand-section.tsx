import React, { FunctionComponent, JSX, useCallback, useEffect, useMemo, useRef } from 'react'
import { Keyboard, NativeScrollEvent, NativeSyntheticEvent, View } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import Reanimated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { observer } from 'mobx-react-lite'

import { CustomText, FilterButtonsNew, ScreenHeader } from '@components'
import { SPLASH_HAND_FILTERS, SPLASH_HAND_SECTION_TABS } from '@constants'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { makeTopTabBarScreenOptions } from '@navigation'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'

import { SplashDistributionModal, SplashDistributionModalRef, SplashList, SplashThePotFaq } from './components'

import { SplashHandSectionProps } from './splash-hand-section.props'
import { FILTERS_CONTAINER_HEIGHT, LABEL_FONT_WEIGHT_FOCUSSED, LABEL_FONT_WEIGHT_UNFOCUSSED, makeStyles } from './splash-hand-section.styles'

const Tab = createMaterialTopTabNavigator()

interface ISplashTabs {
  tabKey: string
  name: string
  label: string
}

const TABS: ISplashTabs[] = [
  {
    tabKey: SPLASH_HAND_SECTION_TABS.splashWinners.tabKey,
    name: SPLASH_HAND_SECTION_TABS.splashWinners.name,
    label: SPLASH_HAND_SECTION_TABS.splashWinners.label
  },
  {
    tabKey: SPLASH_HAND_SECTION_TABS.myWinnings.tabKey,
    name: SPLASH_HAND_SECTION_TABS.myWinnings.name,
    label: SPLASH_HAND_SECTION_TABS.myWinnings.label
  },
  {
    tabKey: SPLASH_HAND_SECTION_TABS.faqs.tabKey,
    name: SPLASH_HAND_SECTION_TABS.faqs.name,
    label: SPLASH_HAND_SECTION_TABS.faqs.label
  }
]

export const SplashHandSection: FunctionComponent<SplashHandSectionProps> = observer(({ route }) => {
  const navigation = useNavigation()
  const { goBackRoute, goBackRouteParams, tabName } = route?.params || {}
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors)

  const { filterDetails } = store.SplashHandLeaderboardStore

  const splashModalRef = useRef<SplashDistributionModalRef>(null)

  const translateY = useSharedValue(tabName === SPLASH_HAND_SECTION_TABS.faqs.name ? FILTERS_CONTAINER_HEIGHT : 0)
  const isFiltersVisible = useRef(true)
  const scrollYPosition = useRef(0)

  const onBackButtonPress = (): void => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
    }
    navigation.goBack()
  }

  const showFilters = useRef(() => {
    if (!isFiltersVisible.current) {
      isFiltersVisible.current = true
      translateY.value = withTiming(0,  { duration: 0 })
    }
  }).current

  const hideFilters = useRef(() => {
    if (isFiltersVisible.current) {
      isFiltersVisible.current = false
      translateY.value = withTiming(-FILTERS_CONTAINER_HEIGHT,  { duration: 0 })
    }
  }).current

  const filtersAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }]
  }))

  useFocusEffect(useCallback(() => {
    trackEventCleverTap(TRACK_EVENTS.SCREEN_VIEWED, store.AuthStore, { screen_name: 'SplashHandSection' })
  }, [store.AuthStore]))

  const AnimatedFilters = useMemo(() => (
    <View style={styles.FiltersContainer} pointerEvents={'box-none'}>
      <Reanimated.View style={[styles.FiltersAnimatedContainer, filtersAnimatedStyle]}>
        <FilterButtonsNew
          filterDetails={filterDetails}
          showViewAll={false}
          filters={SPLASH_HAND_FILTERS}
          eventName={TRACK_EVENTS.STP_GAME_FILTER_CLICKED}
        />
      </Reanimated.View>
    </View>
  ), [filterDetails, filtersAnimatedStyle, styles.FiltersAnimatedContainer, styles.FiltersContainer])

  const onScrollListener = useRef((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const newScrollYPosition = e?.nativeEvent?.contentOffset?.y
    Keyboard.dismiss()

    if (newScrollYPosition > FILTERS_CONTAINER_HEIGHT && newScrollYPosition !== scrollYPosition.current) {
      const direction = newScrollYPosition > scrollYPosition.current ? 'up' : 'down'

      if (direction === 'up') {
        if (isFiltersVisible.current) {
          isFiltersVisible.current = false
          translateY.value = withTiming(-FILTERS_CONTAINER_HEIGHT,  { duration: 500 })
        }
      } else if (direction === 'down') {
        if (!isFiltersVisible.current) {
          isFiltersVisible.current = true
          translateY.value = withTiming(0,  { duration: 500 })
        }
      }
      scrollYPosition.current = newScrollYPosition
    }
  }).current

  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, 3)

  const getTabOptions = useCallback((label: string) => ({
    tabBarItemStyle: [styles.TabBarItem],
    tabBarLabel: ({ focused }): JSX.Element => <CustomText style={[styles.LabelStyle, {
      color: focused
        ? colors.bottomTabNavigatorIconColorActive
        : colors.bottomTabNavigatorIconColorInactive,
      fontWeight: focused ? LABEL_FONT_WEIGHT_FOCUSSED : LABEL_FONT_WEIGHT_UNFOCUSSED
    }]}>{label}</CustomText>
  }), [colors.bottomTabNavigatorIconColorActive, colors.bottomTabNavigatorIconColorInactive, styles.LabelStyle, styles.TabBarItem])

  const renderTab = useRef((tab: ISplashTabs) => {
    const isFaqTab = tab.tabKey === SPLASH_HAND_SECTION_TABS.faqs.tabKey
    trackEventCleverTap(TRACK_EVENTS.STP_TABS_CLICKED, store.AuthStore, { tab_name: tab.name })
    return (props: { navigation: { isFocused: () => boolean } }): JSX.Element | null => {
      if (props.navigation.isFocused()) {
        !isFaqTab ? showFilters() : hideFilters()
        if (isFaqTab) {
          return <SplashThePotFaq />
        }
        return (
          <SplashList
            splashModalRef={splashModalRef}
            tabKey={tab.tabKey}
            onScrollListener={onScrollListener}
            tabFocused={props.navigation.isFocused()}
          />
        )
      }
      return null
    }
  }).current

  useEffect(() => (): void => {
    store.SplashHandLeaderboardStore.clearList()
  }, [])

  return (
    <>
      <View style={styles.Container}>
        <ScreenHeader title={translate('splashThePot.splashThePotTitle')} onBackButtonPress={onBackButtonPress} />
        <View style={styles.ListContainer}>
          <Tab.Navigator
            screenOptions={topTabBarScreenOptions}
            initialLayout={styles.TabBarInitialLayout}
            sceneContainerStyle={styles.TabBarSceneContainer}
            initialRouteName={tabName}
          >
            {TABS.map((tab: ISplashTabs) => (
              <Tab.Screen name={tab.name} key={tab.tabKey} options={getTabOptions(tab.label)}>
                {renderTab(tab)}
              </Tab.Screen>
            ))}
          </Tab.Navigator>
          {AnimatedFilters}
        </View>
      </View>
      <SplashDistributionModal ref={splashModalRef} />
    </>
  )
})
