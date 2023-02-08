import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import { View } from 'react-native'
import Animated, { runOnJS, scrollTo, useAnimatedRef, useAnimatedScrollHandler, useAnimatedStyle, useDerivedValue, useSharedValue } from 'react-native-reanimated'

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

const TabScreen = React.memo((props:any) => {
  const { item, index, isCircular, renderScreen, isFirstTab, isLastTab, currentTabsLength, firstTab, lastTab } = props

  const firstTabAnimatedStyle = useAnimatedStyle(() => {
    return { transform: [{ translateX: (width * currentTabsLength.value) * firstTab.value }] }
  }, [])

  const lastTabAnimatedStyle = useAnimatedStyle(() => {
    return { transform: [{ translateX: (-width * currentTabsLength.value) * lastTab.value }] }
  }, [])

  if (isCircular) {
    return (
      <Animated.View style={isFirstTab ? firstTabAnimatedStyle : isLastTab ? lastTabAnimatedStyle : null}>
        {renderScreen({ item, index })}
      </Animated.View>
    )
  } else {
    return renderScreen({ item, index })
  }
}, () => true)

export const CustomTabViewComponent = forwardRef((props: CustomTabViewProps, ref) => {
  const { tabsData, isCircular, renderScreen, renderTabs, onActiveIndexChange } = props

  const isCircularRequired = isCircular && tabsData.length > 1

  const sceneViewContainerRef = useAnimatedRef<Animated.ScrollView>()
  const scrollX = useSharedValue(0)
  const initialScrollOffset = useSharedValue(0)
  const firstTab = useSharedValue(0)
  const lastTab = useSharedValue(0)
  const currentTabsLength = useSharedValue(1)
  const activeIndex = useSharedValue(0)

  const circularRequired = useSharedValue(false)

  const position = useDerivedValue(() => scrollX.value / width)

  const tabPositionData = useRef({
    activeIndex: 0,
    initialScrollOffset: 0,
    isCircularRequired: false,
  }).current

  const setActiveTabIndex = useRef((index, animated = true) => {
    const prevIndex = tabPositionData.activeIndex
    if (index !== tabPositionData.activeIndex) {
      tabPositionData.activeIndex = index
      activeIndex.value = index
      onActiveIndexChange?.(tabPositionData.activeIndex)
    }

    if (prevIndex !== index) {
      requestAnimationFrame(() => {
        sceneViewContainerRef.current?.scrollTo({ x: initialScrollOffset.value + (index * width), animated })
      })
    }
  }).current

  const onScrollEvent = useAnimatedScrollHandler((event) => {
    scrollX.value = event.contentOffset.x - initialScrollOffset.value

    const newIndex = (Math.round(scrollX.value / width) + currentTabsLength.value) % currentTabsLength.value
    if (circularRequired.value) {

      if (Math.ceil(Math.abs(scrollX.value)) % Math.ceil(width) === 0) {
        lastTab.value = 0
        firstTab.value = 0

        // scrollTo is called twice to fix the flicker while swiping
        // https://github.com/software-mansion/react-native-reanimated/issues/2675#issuecomment-985272222
        scrollTo(sceneViewContainerRef, initialScrollOffset.value + (activeIndex.value * width), 0, false)
        scrollTo(sceneViewContainerRef, initialScrollOffset.value + (activeIndex.value * width), 0, false)

      } else {
        if (scrollX.value > (width * (currentTabsLength.value - 1))) {
          if (firstTab.value !== 1) {
            firstTab.value = 1
            lastTab.value = 0
          }
        } else if (scrollX.value < 0) {
          if (lastTab.value !== 1) {
            firstTab.value = 0
            lastTab.value = 1
          }
        } else {
          firstTab.value = 0
          lastTab.value = 0
        }
      }
    }

    if (newIndex !== activeIndex.value) {
      tabPositionData.activeIndex = newIndex
      activeIndex.value = newIndex
      runOnJS(onActiveIndexChange)(newIndex)
    }

  }, [tabsData.length, isCircular])

  useEffect(() => {

    tabPositionData.isCircularRequired = isCircular && tabsData.length > 1
    tabPositionData.initialScrollOffset = tabPositionData.isCircularRequired ? width : 0

    circularRequired.value = tabPositionData.isCircularRequired
    initialScrollOffset.value = tabPositionData.initialScrollOffset

    if (currentTabsLength.value > tabsData.length) {
      setActiveTabIndex(Math.min(tabPositionData.activeIndex, tabsData.length - 1), false)
    } else {
      setActiveTabIndex(tabsData.length - 1, false)
    }
    currentTabsLength.value = tabsData.length

  }, [tabsData.length])

  useImperativeHandle(ref, () => ({ setActiveTabIndex }))

  return useMemo(() => {

    return (
      <>
        {renderTabs({ position, reanimated: true })}

        <Animated.ScrollView
          ref={sceneViewContainerRef}
          style={styles.ScenesContainer}
          scrollEnabled={tabsData.length > 1}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          snapToInterval={width}
          disableIntervalMomentum={true}
          keyboardDismissMode="on-drag"
          onScroll={onScrollEvent}
          scrollEventThrottle={16}
          decelerationRate={'fast'}
          bounces={false}
        >
          {isCircularRequired ? <View style={styles.EmptyView} /> : null}
          {tabsData.map((item, index) => {
            return (
              <TabScreen key={`tab-view-${item.id || index}`}
                item={item}
                index={index}
                isCircular={isCircular}
                renderScreen={renderScreen}
                isFirstTab={index === 0}
                isLastTab={index === tabsData.length - 1}
                currentTabsLength= { currentTabsLength }
                firstTab={firstTab}
                lastTab={lastTab}
            />)
          })}
          {isCircularRequired ? <View style={styles.EmptyView} /> : null}
        </Animated.ScrollView>
      </>
    )
  }, [tabsData.length])
})

export const CustomTabView = React.memo(CustomTabViewComponent)
