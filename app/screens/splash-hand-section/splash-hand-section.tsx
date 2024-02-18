import React, { FunctionComponent, useRef, useMemo, useCallback } from 'react'
import { View, Animated, NativeScrollEvent, NativeSyntheticEvent, Keyboard } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useTheme } from '@theme'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { makeStyles, FILTERS_CONTAINER_HEIGHT, LABEL_FONT_WEIGHT_FOCUSSED, LABEL_FONT_WEIGHT_UNFOCUSSED } from './splash-hand-section.styles'
import { FilterButtonsNew, ScreenHeader, CustomText } from '@components'
import { SplashHandSectionProps } from './splash-hand-section.props'
import { SPLASH_HAND_FILTERS, SPLASH_HAND_SECTION_TABS } from '@constants'
import { SplashList, SplashListTabType } from './components/splash-list/splash-list'
import { SplashDistributionModal, SplashDistributionModalRef } from './components/splash-distribution-modal/splash-distribution-modal'
import { translate } from '@translate'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { makeTopTabBarScreenOptions } from '@navigation'
import { useStores } from '@models'
import { SplashThePotFaq } from './components/splash-the-pot-faq/splash-the-pot-faq'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

const Tab = createMaterialTopTabNavigator()

const TABS : {
  key: string
  name: string
  label: string
}[] = [
  {
    key: SPLASH_HAND_SECTION_TABS.splashWinners.key,
    name: SPLASH_HAND_SECTION_TABS.splashWinners.name,
    label: SPLASH_HAND_SECTION_TABS.splashWinners.label
  },
  {
    key: SPLASH_HAND_SECTION_TABS.myWinnings.key,
    name: SPLASH_HAND_SECTION_TABS.myWinnings.name,
    label: SPLASH_HAND_SECTION_TABS.myWinnings.label
  },
  {
    key: SPLASH_HAND_SECTION_TABS.faqs.key,
    name: SPLASH_HAND_SECTION_TABS.faqs.name,
    label: SPLASH_HAND_SECTION_TABS.faqs.label
  },
]

export const SplashHandSection: FunctionComponent<SplashHandSectionProps> = observer(({ route }) => {
  const navigation = useNavigation()
  const { goBackRoute, goBackRouteParams, tabName } = route?.params || {}
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors)

  const { filterDetails } = store.SplashHandLeaderboardStore

  const splashModalRef = useRef<SplashDistributionModalRef>(null)

  const translateY = useRef(new Animated.Value(0)).current
  const isFiltersVisible = useRef(true)
  const scrollYPosition = useRef(0)

  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
    }
    navigation.goBack()
  }

  const showFilters = useRef(() => {
    if (!isFiltersVisible.current) {
      isFiltersVisible.current = true
      translateY.setValue(0)
    }
  }).current

  const hideFilters = useRef(() => {
    if (isFiltersVisible.current) {
      isFiltersVisible.current = false
      translateY.setValue(-FILTERS_CONTAINER_HEIGHT)
    }
  }).current

  useFocusEffect(
    useCallback(() => {
      trackEventCleverTap(TRACK_EVENTS.SCREEN_VIEWED, store.AuthStore, { screen_name: 'SplashHandSection' }).then(() => {})
    }, []),
  )

  const AnimatedFilters = useMemo(
    () => (
      <View style={styles.FiltersContainer} pointerEvents={'box-none'}>
        <Animated.View style={[styles.FiltersAnimatedContainer, { transform: [{ translateY }] }]}>
          <FilterButtonsNew
            filterDetails={filterDetails}
            showViewAll={false}
            filters={SPLASH_HAND_FILTERS}
            eventName={TRACK_EVENTS.STP_GAME_FILTER_CLICKED}
          />
        </Animated.View>
      </View>
    ),
    [],
  )

  const onScrollListener = useRef((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const newScrollYPosition = e?.nativeEvent?.contentOffset?.y
    Keyboard.dismiss()

    if (newScrollYPosition > FILTERS_CONTAINER_HEIGHT && newScrollYPosition !== scrollYPosition.current) {
      const direction = newScrollYPosition > scrollYPosition.current ? 'up' : 'down'

      if (direction === 'up') {
        if (isFiltersVisible.current) {
          isFiltersVisible.current = false
          Animated.timing(translateY, {
            toValue: -FILTERS_CONTAINER_HEIGHT,
            useNativeDriver: true,
            duration: 500,
          }).start()
        }
      } else if (direction === 'down') {
        if (!isFiltersVisible.current) {
          isFiltersVisible.current = true
          Animated.timing(translateY, {
            toValue: 0,
            useNativeDriver: true,
            duration: 500,
          }).start()
        }
      }
      scrollYPosition.current = newScrollYPosition
    }
  }).current

  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, 3)

  const getTabOptions = useCallback((label: string) => {
    return {
      tabBarItemStyle: [styles.TabBarItem],
      tabBarLabel: ({ focused }) => <CustomText style={[styles.LabelStyle, {
        color: focused
          ? colors.bottomTabNavigatorIconColorActive
          : colors.bottomTabNavigatorIconColorInactive,
        fontWeight: focused ? LABEL_FONT_WEIGHT_FOCUSSED : LABEL_FONT_WEIGHT_UNFOCUSSED
      }]}>{label}</CustomText>,
    }
  }, [])

  const renderTab = useRef((tab: { key: string }) => {
    const isFaqTab = tab.key === 'FAQs'
    trackEventCleverTap(TRACK_EVENTS.STP_TABS_CLICKED, store.AuthStore, { tab_name: tab.key })
    return (props: { navigation: { isFocused: () => boolean } }) => {
      if (props.navigation.isFocused()) {
        !isFaqTab ? showFilters() : hideFilters()
        if (isFaqTab) {
          return <SplashThePotFaq />
        }
        return (
          <SplashList
            splashModalRef={splashModalRef}
            tabType={tab.key as SplashListTabType}
            onScrollListener={onScrollListener}
            tabFocused={props.navigation.isFocused()}
          />
        )
      }
      return null
    }
  }).current

  return (
    <>
      <View style={styles.Container}>
        <ScreenHeader title={translate('splashThePot.splashThePotTitle')} onBackButtonPress={onBackButtonPress} />
        <View style={styles.ListContainer}>
          {AnimatedFilters}
          <Tab.Navigator
            screenOptions={topTabBarScreenOptions}
            initialLayout={styles.TabBarInitialLayout}
            sceneContainerStyle={styles.TabBarSceneContainer}
            initialRouteName={tabName}
          >
            {TABS.map((tab) => {
              return (
                <Tab.Screen
                  name={tab.name}
                  key={tab.key}
                  options={getTabOptions(tab.label)}
                  listeners={{
                    tabPress: showFilters,
                    swipeStart: showFilters,
                  }}
                >
                  {renderTab(tab)}
                </Tab.Screen>
              )
            })}
          </Tab.Navigator>
        </View>
      </View>
      <SplashDistributionModal ref={splashModalRef} />
    </>
  )
})
