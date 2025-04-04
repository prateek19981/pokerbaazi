import { CustomView, ScreenHeader } from '@components'
import { palette } from '@theme'
import { Device } from '@utils'
import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import Reanimated, { useAnimatedStyle, interpolate, Extrapolation, SharedValue } from 'react-native-reanimated'
import { TabBarTabs, TabBarTabsRef } from './tab-bar-tabs'
import { StyleSheet } from 'react-native'
import { ScreenType } from '@screens'
import { TAB_HEIGHT_SERIES_NAVIGATOR, HEADER_HEIGHT } from '@constants'

export interface TabBarRef {
  setSelectedIndex?: React.Dispatch<React.SetStateAction<number>>
}
interface TabBarProps {
  title: string
  groupType: 'category' | 'player'| 'tag'
  tabs: {
    name: 'VideosSeries' | 'ShortsSeries'
    label: string
    component: ScreenType
    props: ObjectType
  }[]
  onPressTab: (route: 'VideosSeries'|'ShortsSeries') => void
  scrollY: SharedValue<number>
  tabHeader: React.JSX.Element|null
  setInitialPadding: React.Dispatch<React.SetStateAction<number>>
}
const styles = StyleSheet.create({
  TabBarContainer: { position: 'absolute', top: 0, left: 0, right: 0, backgroundColor: palette.black0F },
  GroupContainer: { width: '100%' },
  AnimatedScreenHeaderContainer: { position: 'absolute', left: 0, top: 0, right: 0, backgroundColor: palette.black00 },
  TitleStyle: { fontSize: 16, color: palette.white },
  HeaderContainerStyle: { backgroundColor: palette.black00 },
  BackButtonContainer: {
    position: 'absolute',
    paddingHorizontal: 21,
    top: 0,
    backgroundColor: palette.transparent,
    marginTop: 8 + (Device.isIOS ? 50 : 40)
  },
  BackButton: {
    height: 32,
    width: 32,
    left: -10
  }
})

export const TabBar = forwardRef<TabBarRef, TabBarProps>(({ title, groupType, tabs, onPressTab, scrollY, tabHeader, setInitialPadding }, ref) => {
  const tabBarTabsRef = useRef<TabBarTabsRef | null>(null)
  const [measuredHeight, setMeasuredHeight] = useState(null)
  const isSeriesGroupHeaderAvailable = !!tabHeader

  const onLayout = (event): void => {
    if (measuredHeight === null) {
      const height = event.nativeEvent.layout.height
      setInitialPadding(height)
      setMeasuredHeight(height)
    }
  }
  const GROUP_HEADER_HEIGHT = measuredHeight || 0

  const style = useAnimatedStyle(() => ({
    top: interpolate(
      scrollY.value,
      [0, GROUP_HEADER_HEIGHT - HEADER_HEIGHT - TAB_HEIGHT_SERIES_NAVIGATOR],
      [0, -(GROUP_HEADER_HEIGHT - HEADER_HEIGHT - TAB_HEIGHT_SERIES_NAVIGATOR)],
      Extrapolation.CLAMP
    )
  }))
  const styleHeader = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [0,  GROUP_HEADER_HEIGHT - HEADER_HEIGHT - TAB_HEIGHT_SERIES_NAVIGATOR], [0, 1], Extrapolation.CLAMP),
    top: interpolate(
      scrollY.value,
      [0, GROUP_HEADER_HEIGHT - HEADER_HEIGHT - TAB_HEIGHT_SERIES_NAVIGATOR],
      [0, GROUP_HEADER_HEIGHT - HEADER_HEIGHT - TAB_HEIGHT_SERIES_NAVIGATOR],
      Extrapolation.CLAMP
    )
  }))

  useImperativeHandle(ref, () => ({
    setSelectedIndex: tabBarTabsRef.current?.setSelectedIndex
  }))

  return (
    <Reanimated.View onLayout={onLayout} style={[styles.TabBarContainer, style]}>
      {/* category header */}
      {
        isSeriesGroupHeaderAvailable
          ? <CustomView style={styles.GroupContainer}>{tabHeader}</CustomView>
          : <CustomView style={{ height: HEADER_HEIGHT }}/>
      }
      {/* absolute header without back button */}
      <Reanimated.View style={[styles.AnimatedScreenHeaderContainer, isSeriesGroupHeaderAvailable && styleHeader]}>
        <ScreenHeader
          title={title}
          titleStyle={styles.TitleStyle}
          containerStyle={styles.HeaderContainerStyle}
        />
      </Reanimated.View>
      {/* tabs */}
      <TabBarTabs groupType={groupType} ref={tabBarTabsRef} tabs={tabs} onPressTab={onPressTab} />
    </Reanimated.View>
  )
})
