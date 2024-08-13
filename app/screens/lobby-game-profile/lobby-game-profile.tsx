import React, { useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { TouchableOpacity } from 'react-native-gesture-handler'
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue
} from 'react-native-reanimated'

import { useTheme } from '@theme'
import { useStores } from '@models'
import { CustomText } from '@components'

import { Header } from './components/header/header'
import { CashGames } from './components/cash-games/cash-games'
import { Tournaments } from './components/tournaments/tournaments'
import { Career } from './components/career/career'
import { Zoom } from './components/zoom/zoom'

import { makeStyles } from './lobby-game-profile.styles'

const HEADER_MAX_HEIGHT = 244
const HEADER_MIN_HEIGHT = 66 + 30
const HEADER_SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT

interface LobbyGameProfilePropsProps {
  route: {
    params: {
      userId: number
      userName: string
      activeTab?: number
    }
  }
}

export const LobbyGameProfile = observer((props: LobbyGameProfilePropsProps) => {
  const { route } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const tabScrollRef = useRef<ScrollView>(null)

  const userId = route?.params?.userId || store.AuthStore.userId
  const userName = route?.params?.userName || store.AuthStore.userNickname

  const tabs: any[] = [
    { name: 'Cash Games', component: <CashGames userId={userId} /> },
    { name: '⚡Fast', component: <Zoom userId={userId} /> },
    { name: 'Tournaments', component: <Tournaments userId={userId} /> },
    { name: 'Career ', component: <Career userId={userId} /> }
  ]

  const [activeTab, setActiveTab] = useState(route?.params?.activeTab || 0)

  const scrollY = useSharedValue(0, true)

  const headerHeight = useDerivedValue(() => {
    return interpolate(scrollY.value, [0, HEADER_SCROLL_DISTANCE], [HEADER_MAX_HEIGHT, HEADER_MIN_HEIGHT], Extrapolation.CLAMP)
  })

  const headerContainerStyle = useAnimatedStyle(() => {
    return { height: headerHeight.value }
  })

  const onScrollEvent = useAnimatedScrollHandler(
    {
      onScroll: (event) => {
        scrollY.value = event.contentOffset.y
      }
    },
    []
  )

  return (
    <View style={styles.Flex}>
      <Animated.ScrollView
        style={[styles.Flex, styles.ScrollContainer]}
        contentContainerStyle={styles.ParentScrollContainer}
        scrollEventThrottle={16}
        onScroll={onScrollEvent}
      >
        <View style={{ marginTop: HEADER_MAX_HEIGHT + HEADER_MIN_HEIGHT + 15 }}>{tabs[activeTab].component}</View>
      </Animated.ScrollView>
      <Animated.View style={[styles.HeaderContainer, headerContainerStyle]}>
        <Header
          headerHeight={headerHeight}
          offset={scrollY}
          headerMaxHeight={HEADER_MAX_HEIGHT}
          headerScrollDistance={HEADER_SCROLL_DISTANCE}
          userName={userName}
          userId={userId}
        />
        <View style={styles.ContentContainer}>
          <ScrollView horizontal={true} ref={tabScrollRef} showsHorizontalScrollIndicator={false}>
            {tabs?.map((tab, index) => {
              const isActiveTab = index === activeTab
              return (
                <TouchableOpacity
                  key={`${tab.name}-${index}`}
                  onPress={() => {
                    setActiveTab(index)
                    tabScrollRef.current?.scrollTo({ x: index >= 2 ? 1000 : 0, animated: true })
                  }}
                  activeOpacity={1}
                  style={styles.TabContainer}
                >
                  <CustomText style={[styles.TabTitle, { color: isActiveTab ? colors.palette.white : colors.tabBarInactiveTextColor }]}>
                    {tab.name}
                  </CustomText>
                  {isActiveTab ? <View style={styles.ActiveTabIndicator} /> : null}
                </TouchableOpacity>
              )
            })}
          </ScrollView>
        </View>
      </Animated.View>
    </View>
  )
})
