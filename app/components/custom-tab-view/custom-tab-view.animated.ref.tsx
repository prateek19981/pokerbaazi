import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated, ScrollView, View } from 'react-native'

import { Device } from '@utils'

import { styles } from './custom-tab-view.styles'

const width = Device.screenWidth

interface CustomTabViewProps {
  tabsData: any[]
  renderScreen: (props) => React.ReactElement
  renderTabs: (props) => React.ReactElement
  onActiveIndexChange: (index) => void
  isCircular?: boolean
}

const TabScreen = forwardRef((props:any, ref) => {
  const { item, index, currentTabsLength, isCircular, renderScreen } = props

  const tabContainer = useRef(null)
  const isFirstTab = index === 0
  const isLastTab = index === currentTabsLength - 1

  useImperativeHandle(ref, () => ({
    shiftTab: (reset = false) => {
      let shift = 0
      if (reset) {
        shift = 0
      } else if (isFirstTab) {
        shift = 1
      } else if (isLastTab) {
        shift = -1
      }

      tabContainer.current.setNativeProps({ style: { transform: [{ translateX: shift * width * currentTabsLength }] } })

    }
  }))

  if (isCircular) {
    return (
      <View ref={tabContainer}>
        {renderScreen({ item, index })}
      </View>
    )
  } else {
    return renderScreen({ item, index })
  }
})

export const CustomTabViewComponent = forwardRef((props: CustomTabViewProps, ref) => {
  const { tabsData, isCircular, renderScreen, renderTabs, onActiveIndexChange } = props

  const isCircularRequired = isCircular && tabsData.length > 1

  const sceneViewContainerRef = useRef(null)
  const scrollX = useRef(new Animated.Value(0)).current
  const offset = useRef(new Animated.Value(0)).current
  const tabsRef = useRef([]).current

  const tabPositionData = useRef({
    position: Animated.subtract(Animated.divide(scrollX, width), offset),
    activeIndex: 0,
    currentTabsLength: 1,
    isCircularRequired: false,
    initialScrollOffset: 0,
    isFirstTabShifted: false,
    isLastTabShifted: false,
  }).current

  const setActiveTabIndex = useRef((index, animated = true, force = false) => {
    const prevIndex = tabPositionData.activeIndex
    if ((index !== tabPositionData.activeIndex) || force) {
      tabPositionData.activeIndex = index
      onActiveIndexChange?.(tabPositionData.activeIndex)
    }

    if ((prevIndex !== index) || force) {
      requestAnimationFrame(() => {
        sceneViewContainerRef.current?.scrollTo({ x: tabPositionData.initialScrollOffset + (index * width), animated })
      })
    }
  }).current

  const onActiveTabChange = (index) => {
    tabPositionData.activeIndex = index
    onActiveIndexChange?.(tabPositionData.activeIndex)
  }

  /*
  * firstTab : true for shifting, false for resetting
  * lastTab : true for shifting, false for resetting
  */
  const shiftTabs = (firstTab = false, lastTab = false) => {
    if (tabPositionData.isFirstTabShifted !== firstTab) {
      tabsRef[0]?.shiftTab(!firstTab)
      tabPositionData.isFirstTabShifted = firstTab
    }
    if (tabPositionData.isLastTabShifted !== lastTab) {
      tabsRef[tabPositionData.currentTabsLength - 1]?.shiftTab(!lastTab)
      tabPositionData.isLastTabShifted = lastTab
    }
  }

  const onScrollListener = useCallback(({ nativeEvent }) => {
    scrollX.setValue(nativeEvent.contentOffset.x)

    const scrollXValue = nativeEvent.contentOffset.x - tabPositionData.initialScrollOffset
    const newIndex = (Math.round(scrollXValue / width) + tabPositionData.currentTabsLength) % tabPositionData.currentTabsLength

    if (tabPositionData.isCircularRequired) {

      const distanceToEdge = Math.abs(scrollXValue % width)

      if (Math.abs(distanceToEdge) <= 2 || Math.abs(width - distanceToEdge) <= 2) {

        requestAnimationFrame(() => {
          sceneViewContainerRef.current?.scrollTo({ x: tabPositionData.initialScrollOffset + (tabPositionData.activeIndex * width), animated: false })
          shiftTabs(false, false)
        })

      } else {
        if (scrollXValue > (width * (tabPositionData.currentTabsLength - 1))) {
          shiftTabs(true, false)
        } else if (scrollXValue < 0) {
          shiftTabs(false, true)
        } else {
          shiftTabs(false, false)
        }
      }
    }

    if (newIndex !== tabPositionData.activeIndex) {
      onActiveTabChange(newIndex)
    }

  }, [])

  useEffect(() => {
    tabPositionData.isCircularRequired = isCircular && tabsData.length > 1
    tabPositionData.initialScrollOffset = tabPositionData.isCircularRequired ? width : 0

    if (tabPositionData.currentTabsLength > tabsData.length) {
      setActiveTabIndex(Math.min(tabPositionData.activeIndex, tabsData.length - 1), false, true)
    } else {
      setActiveTabIndex(tabsData.length - 1, false, false)
    }
    offset.setValue(tabPositionData.isCircularRequired ? 1 : 0)
    tabPositionData.currentTabsLength = tabsData.length

  }, [tabsData.length])

  useImperativeHandle(ref, () => ({ setActiveTabIndex }))

  console.log('TAB VIEW RENDERED - ANIMATED REF')

  return useMemo(() => {
    return (
      <>
        {renderTabs({ position: tabPositionData.position, reanimated: false })}

        <ScrollView
          ref={sceneViewContainerRef}
          style={styles.ScenesContainer}
          scrollEnabled={tabsData.length > 1}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          snapToInterval={width}
          disableIntervalMomentum={true}
          keyboardDismissMode="on-drag"
          onScroll={onScrollListener}
          scrollEventThrottle={16}
          decelerationRate={'fast'}
          bounces={false}
        >
          {isCircularRequired ? <View style={styles.EmptyView} /> : null}
          {tabsData.map((item, index) => (
            <TabScreen
              key={`tab-view-${index}`}
              ref={ref => (tabsRef[index] = ref)}
              item={item}
              index={index}
              currentTabsLength={tabsData.length}
              isCircular={isCircular}
              renderScreen={renderScreen}
            />
          ))}
          {isCircularRequired ? <View style={styles.EmptyView} /> : null}
        </ScrollView>
      </>
    )
  }, [tabsData.length])

})

export const CustomTabView = React.memo(CustomTabViewComponent)
