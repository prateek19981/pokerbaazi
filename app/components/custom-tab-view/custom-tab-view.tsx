import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated } from 'react-native'

import { Device } from '@utils'

import { styles } from './custom-tab-view.styles'

const width = Device.windowWidth

interface CustomTabViewProps {
  tabsData: any[],
  renderScreen: (props) => React.ReactElement,
  renderTabs: (props) => React.ReactElement,
  onActiveIndexChange:(index) => void
  isCircular?: boolean
}

export const CustomTabViewComponent = forwardRef((props:CustomTabViewProps, ref) => {
  const { tabsData, renderScreen, renderTabs, onActiveIndexChange } = props
  console.log('CustomTabViewComponent============>', 'RENDER')
  const sceneViewContainerRef = useRef(null)
  const scrollX = useRef(new Animated.Value(0)).current

  const tabPositionData = useRef({
    position: Animated.divide(scrollX, width),
    activeIndex: 0,
    currentTabsLength: 1
  }).current

  const onScrollListener = ({ nativeEvent: { contentOffset: { x: scrollX } } }) => {
    const newIndex = Math.round(scrollX / Device.windowWidth)
    if (newIndex !== tabPositionData.activeIndex) {
      tabPositionData.activeIndex = newIndex
      onActiveIndexChange(tabPositionData.activeIndex)
    }
  }

  const onScrollEvent = useRef(
    Animated.event(
      [{ nativeEvent: { contentOffset: { x: scrollX } } }],
      { useNativeDriver: true, listener: onScrollListener })
  ).current

  const setActiveTabIndex = useRef((index, animated = true) => {
    sceneViewContainerRef.current.scrollTo({ x: index * Device.screenWidth, animated })
  }).current

  useEffect(() => {
    if (tabsData.length && (tabsData.length < tabPositionData.currentTabsLength)) {
      const isLastTab = tabPositionData.activeIndex === (tabPositionData.currentTabsLength - 1)
      if (isLastTab) {
        sceneViewContainerRef.current.scrollTo({ x: tabsData.length * Device.screenWidth, animated: false })
      }
    }
    tabPositionData.currentTabsLength = tabsData.length
  }, [tabsData.length])

  useMemo(() => {

  }, [tabsData.length])

  useImperativeHandle(ref, () => ({ setActiveTabIndex }))

  return (
    <>
      { renderTabs({ position: tabPositionData.position })}

      <Animated.ScrollView
        ref={sceneViewContainerRef}
        style={styles.ScenesContainer}
        scrollEnabled={tabsData.length > 1}
        horizontal={true}
        snapToInterval={width}
        disableIntervalMomentum={true}
        keyboardDismissMode="on-drag"
        onScroll={onScrollEvent}
        scrollEventThrottle={16}
        decelerationRate="fast"
      >

        { tabsData.map((item, index) => renderScreen({ item, index })) }

      </Animated.ScrollView>
    </>
  )
})

export const CustomTabView = React.memo(CustomTabViewComponent)
