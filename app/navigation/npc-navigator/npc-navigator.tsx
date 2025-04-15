import { useStores } from '@models'
import { IndiaLeaderboard } from '@screens'

import React, { useRef } from 'react'
import { Animated, useWindowDimensions, ViewStyle } from 'react-native'
import CustomNpcTabs from './custom-npc-tabs'

export enum PT_HOME_TAB_TYPES {
  ACTIVE = 'Active',
  COMPLETED = 'Completed'
}
const IndiaLb = ({ sliderHeight }: { sliderHeight: number }): React.JSX.Element => <IndiaLeaderboard sliderHeight={sliderHeight} />

const StateLb = ({ sliderHeight }: { sliderHeight: number }): React.JSX.Element => (
  <IndiaLeaderboard isStateLb sliderHeight={sliderHeight} />
)

export const tabs = (): { name: string; component: React.ComponentType<{ sliderHeight: number }> }[] => [
  { name: 'India Leaderboard', component: IndiaLb },
  { name: 'State Leaderboard', component: StateLb }
]

const stickyTabContainer: ViewStyle = {
  height: 48,
  backgroundColor: 'white',
  justifyContent: 'center',
  zIndex: 10
}

export const NpcNavigator = ({ sliderHeight = 0 }) => {
  const { NPCStore } = useStores()
  const { updateActiveTab } = NPCStore
  const scrollRef = useRef<any>(null)
  const { width } = useWindowDimensions()

  const tabList = tabs()

  const handleScrollEnd = (e) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / width)
    const selectedTab = tabList[index]?.name
    if (selectedTab) updateActiveTab(selectedTab)
  }

  const scrollToIndex = (index: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ x: width * index, animated: true })
    }
  }

  return (
    <>
      <Animated.View style={stickyTabContainer}>
        <CustomNpcTabs onTabPress={scrollToIndex} />
      </Animated.View>

      <Animated.ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
        scrollEventThrottle={16}
      >
        {tabList.map(({ component: Component, name }) => (
          <Component key={name} sliderHeight={sliderHeight} />
        ))}
      </Animated.ScrollView>
    </>
  )
}
