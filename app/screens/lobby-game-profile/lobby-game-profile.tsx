import React, { useRef, useState } from 'react'
import { Animated, ScrollView, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { TouchableOpacity } from 'react-native-gesture-handler'

import { useTheme } from '@theme'
import { useStores } from '@models'

import { Header } from './components/header/header'
import { CashGames } from './components/cash-games/cash-games'
import { Tournaments } from './components/tournaments/tournaments'
import { Career } from './components/career/career'
import { Zoom } from './components/zoom/zoom'

import { LobbyGameProfilePropsProps } from './lobby-game-profile.props'
import { makeStyles } from './lobby-game-profile.styles'
import { WhatAreStats } from './components/what-are-stats/what-are-stats'

const HEADER_MAX_HEIGHT = 244
const HEADER_MIN_HEIGHT = 66 + 30
const HEADER_SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT

export const LobbyGameProfile: React.FunctionComponent<LobbyGameProfilePropsProps> = observer(({ route }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const tabScrollRef = useRef(null)

  const userId = route?.params?.userId || store.AuthStore.userId
  const userName = route?.params?.userName || store.AuthStore.userNickname

  const tabs: any[] = [
    { name: 'Cash Games', component: <CashGames userId={userId} /> },
    { name: 'Tournaments', component: <Tournaments userId={userId} /> },
    { name: 'Career ', component: <Career userId={userId} /> },
    { name: 'What Are Stats?', component: <WhatAreStats /> },
    { name: '⚡Flash', component: <Zoom userId={userId} /> },
  ]

  const [activeTab, setActiveTab] = useState(0)

  const scrollY = useRef(new Animated.Value(0)).current

  const headerHeight = scrollY.interpolate({
    inputRange: [0, HEADER_SCROLL_DISTANCE],
    outputRange: [HEADER_MAX_HEIGHT, HEADER_MIN_HEIGHT],
    extrapolate: 'clamp',
  })

  return (
    <View style={styles.Flex}>
      <ScrollView
        style={[styles.Flex, styles.ScrollContainer]}
        scrollEventThrottle={16}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
      >
        <View style={{ marginTop: HEADER_MAX_HEIGHT + HEADER_MIN_HEIGHT + 15 }}>{tabs[activeTab].component}</View>
      </ScrollView>
      <Animated.View style={[styles.HeaderContainer, { height: headerHeight }]}>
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
          {
            tabs.map((tab, index) => {
              const isActiveTab = index === activeTab
              return (
                  <TouchableOpacity
                    key={`${tab.name}-${index}`}
                    onPress={() => {
                      setActiveTab(index)
                      tabScrollRef.current.scrollTo({ x: index >= 2 ? 1000 : 0, animated: true })
                    }}
                    activeOpacity={1}
                    style={styles.TabContainer}
                  >
                    <Text style={[styles.TabTitle, { color: isActiveTab ? colors.palette.white : colors.tabBarInactiveTextColor }]}>
                      {tab.name}
                    </Text>
                    { isActiveTab ? <View style={styles.ActiveTabIndicator} /> : null }
                  </TouchableOpacity>
              )
            }
            )}
          </ScrollView>
        </View>
      </Animated.View>
    </View>
  )
})
