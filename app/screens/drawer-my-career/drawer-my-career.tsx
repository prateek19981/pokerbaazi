import React, { useRef, useState } from 'react'
import { Animated, ScrollView, Text, View } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'

import { makeStyles } from './drawer-my-career.styles'
import { DrawerMyCareerHeader } from './components/drawer-my-career-header/drawer-my-career-header'
import { CashGames } from './components/cash-games/cash-games'
import { Tournaments } from './components/tournaments/tournaments'
import { Career } from './components/career/career'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import { CareerProps } from './drawer-my-career.props'
import { useStores } from '@models'

const HEADER_MAX_HEIGHT = 255
const HEADER_MIN_HEIGHT = 66 + 30
const HEADER_SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT

export const DrawerMyCareer: React.FunctionComponent<CareerProps> = observer(({ route }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const userId = route?.params?.userId || store.AuthStore.userId
  const userName = route?.params?.userName || store.AuthStore.userNickname

  const tabs: any[] = [
    { name: 'Cash Games', component: <CashGames userId={userId}/> },
    { name: 'Tournaments', component: <Tournaments userId={userId}/> },
    { name: 'Career ', component: <Career userId={userId} /> },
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
          userName={userName}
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
})
