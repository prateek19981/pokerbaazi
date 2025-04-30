import React, { memo, useEffect } from 'react'
import { StyleSheet, View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import Svg, { Defs, Mask, Rect } from 'react-native-svg'
import { CustomFastText, CustomImage, CustomPressable, CustomTouchableOpacity, CustomView } from '@components'
import { styles, TABBAR_BACKGROUND_COLOR, TABBAR_WIDTH } from './tab-bar.styles'
import { darkBlurType } from '@theme'
import { BlurView } from '@react-native-community/blur'
import { POKER_TV_TABS } from '@constants'
import { getImage, SVGS } from '@assets'
import { Device } from '@utils'
import { useNavigation } from '@react-navigation/native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

interface TabIconProps {
  focused: boolean
  name: string
}

const TabIcon: React.FC<TabIconProps> = memo((props) => {
  const { focused = false, name = '' } = props
  const imageName = name === POKER_TV_TABS.learn.name
    ? (focused ? 'learn_tab_icon_focused' : 'learn_tab_icon')
    : (focused ? 'poker_tv_tab_icon_focused' : 'poker_tv_tab_icon')

  return <CustomImage source={getImage(imageName)} style={styles.TabIcon} />
})

const isPokerTvSelected = (route: string): boolean => route?.toLowerCase?.()?.includes?.('pokertv')

const SearchButton: React.FC<{ selectedroute: string }> = memo(({ selectedroute }) => {
  const store = useStores()
  const navigation = useNavigation()
  const onPress = (): void => {
    trackEventCleverTap(TRACK_EVENTS.POKER_TV_SEARCH_CLICKED, store?.AuthStore, {
      source: isPokerTvSelected(selectedroute) ? POKER_TV_TABS.pokerTv.name : POKER_TV_TABS.learn.name,
      button: 'search_icon'
    })
    navigation.navigate('PokerTvDiscover', { navigationFrom: isPokerTvSelected(selectedroute) ? 'poker_tv' : 'learn'
    })
  }
  const testId = isPokerTvSelected(selectedroute) ? 'pokertv-search-icon' : 'learn-search-icon'
  return (
    <CustomPressable testID={testId} style={styles.SearchContainer} onPress={onPress}>
      <SVGS.SearchThin height={24} width={24}/>
    </CustomPressable>
  )
})

export const TabBar = ({ state, descriptors, navigation }) => {
  const selectedroute = state.routeNames[state.index]
  const translateVal = useSharedValue(isPokerTvSelected(selectedroute) ? 0 : TABBAR_WIDTH / 2)
  useEffect(() => {
    translateVal.value = withTiming(isPokerTvSelected(selectedroute) ? 0 : TABBAR_WIDTH / 2)
  }, [selectedroute])

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateVal.value }]
  }))

  return (
    <View testID='pokertv-top-tab' style={styles.Container}>
      <SearchButton selectedroute={selectedroute}/>

      <CustomView style={styles.BlurContainer}>
        {
          Device.isIOS
            ? <BlurView style={StyleSheet.absoluteFillObject} blurAmount={20} blurType={darkBlurType} />
            : <CustomView style={styles.BackgroundBlurAndroid} />
        }
        <Animated.View style={[ StyleSheet.absoluteFillObject, animatedStyle]}>
          <CustomView style={styles.BlackBackgroundLayer} />
          <Svg height={'100%'} width={TABBAR_WIDTH} style={StyleSheet.absoluteFillObject}>
            <Defs>
              <Mask id="mask" x="0" y="0" width="100%" height="100%">
                <Rect x="0" y="0" width="100%" height="100%" fill="white" />
                <Rect testID={'pokertv-top-tab-selected'} x="0" y="0" width="50%" height="100%" fill="black" ry="50%" />
              </Mask>
            </Defs>
            <Rect x="0" y="0" width="100%" height="100%" fill={TABBAR_BACKGROUND_COLOR} mask="url(#mask)" />
          </Svg>
        </Animated.View>
      </CustomView>

      {state.routes.map((route, index) => {
        const target = route.key
        const { options } = descriptors[route.key]

        const focused = state.index === index
        const onPress = (): void => {
          const event = navigation.emit({
            type: 'tabPress',
            target,
            canPreventDefault: true
          })

          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params)
          }

          translateVal.value = withTiming((isPokerTvSelected(route.name) ? 0 : (TABBAR_WIDTH / 2)))
        }

        return (
          <CustomTouchableOpacity testID={`pokertv-top-tab-${route.name}`} key={route.key} onPress={onPress} style={styles.TabBarButton}>
            <TabIcon focused={focused} name={route.name} />
            <CustomFastText style={[styles.TabLabel, focused && styles.TabLabelFocused]}>{options.label}</CustomFastText>
          </CustomTouchableOpacity>
        )
      })}
    </View>
  )
}
