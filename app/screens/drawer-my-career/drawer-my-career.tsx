import React, { useRef, useState } from 'react'
import { Animated, ScrollView, View, Text } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'

import { styles } from './drawer-my-career.styles'
import { DrawerMyCareerHeader } from './components/drawer-my-career-header/drawer-my-career-header'
import { CashGames } from './components/cash-games/cash-games'
import { Tournaments } from './components/tournaments/tournaments'
import { Career } from './components/career/career'
import { colors } from '@theme'
import { GameStats } from './components/game-stats/game-stats'

const HEADER_MAX_HEIGHT = 255
const HEADER_MIN_HEIGHT = 66 + 30
const HEADER_SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT

const tabs: any[] = [
  { name: 'Cash Games', component: <CashGames /> },
  { name: 'Tournaments', component: <Tournaments /> },
  { name: 'Career ', component: <Career /> },
]

export const DrawerMyCareer = () => {
  const [activeTab, setActiveTab] = useState(0)

  const scrollY = useRef(new Animated.Value(0)).current

  const headerHeight = scrollY.interpolate({
    inputRange: [0, HEADER_SCROLL_DISTANCE],
    outputRange: [HEADER_MAX_HEIGHT, HEADER_MIN_HEIGHT],
    extrapolate: 'clamp',
  })

  return (
    <View style={styles.Flex}>
      <ScrollView style={[styles.Flex, styles.ScrollContainer]} scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}>
        <View style={{ marginTop: HEADER_MAX_HEIGHT + HEADER_MIN_HEIGHT + 15 }}>
          {tabs[activeTab].component}
        </View>
      </ScrollView>
      <Animated.View style={[styles.HeaderContainer, { height: headerHeight }]}>
        <DrawerMyCareerHeader
          headerHeight={headerHeight}
          offset={scrollY}
          headerMaxHeight={HEADER_MAX_HEIGHT}
          headerScrollDistance={HEADER_SCROLL_DISTANCE}
        />
        <View style={styles.ContentContainer}>
          {
            tabs.map((tab, index) =>
              <TouchableOpacity key={`${tab.name}-${index}`} onPress={() => setActiveTab(index)} activeOpacity={1} style={styles.TabContainer}>
                <Text style={[styles.TabTitle, {
                  color: index === activeTab ? colors.palette.white : colors.tabBarInactiveTextColor,
                }]}>
                  {tab.name}
                </Text>
                {
                  activeTab === index
                    ? <View style={styles.ActiveTabIndicator} /> : null
                }
              </TouchableOpacity>
            )
          }
        </View>
      </Animated.View>
    </View>
  )
}
