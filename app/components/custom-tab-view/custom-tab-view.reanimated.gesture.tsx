import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import { View } from 'react-native'
import { Gesture, GestureDetector } from 'react-native-gesture-handler'
import Animated, { runOnJS, useAnimatedReaction, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'

import { Device } from '@utils'
import { CustomTabViewProps } from './custom-tab-view.props'
import { styles } from './custom-tab-view.styles'

const width = Device.screenWidth
const swipeVelocityMultiplier = Device.isAndroid ? 2 : 1.5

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
      <Animated.View style={[{ height: Device.screenHeight, width: Device.screenWidth }, isFirstTab ? firstTabAnimatedStyle : isLastTab ? lastTabAnimatedStyle : null]}>
        {renderScreen({ item, index })}
      </Animated.View>
    )
  } else {
    return renderScreen({ item, index })
  }
}, (prevProps, nextProps) => prevProps.isCircular === nextProps.isCircular && prevProps.index === nextProps.index)

export const CustomTabViewComponent = forwardRef((props: CustomTabViewProps, ref) => {
  const { tabsData, isCircular, renderScreen, renderTabs, onActiveIndexChange } = props

  const isCircularRequired = isCircular && tabsData.length > 1

  const scrollX = useSharedValue(0, true)
  const initialScrollOffset = useSharedValue(0, true)
  const firstTab = useSharedValue(0, true)
  const lastTab = useSharedValue(0, true)
  const currentTabsLength = useSharedValue(1, true)
  const activeIndex = useSharedValue(0, true)

  const offsetX = useSharedValue(0, true)

  const tabPositionData = useRef({
    activeIndex: 0,
    initialScrollOffset: 0,
  }).current

  const setActiveTabIndex = useRef((index: number) => {
    activeIndex.value = index
    scrollX.value = -(index * width)

    if (index !== tabPositionData.activeIndex) {
      tabPositionData.activeIndex = index
      onActiveIndexChange?.(tabPositionData.activeIndex)
    }

  }).current

  const setTabPositionData = useRef((index: number) => {
    activeIndex.value = index
    tabPositionData.activeIndex = index
    onActiveIndexChange?.(tabPositionData.activeIndex)
  }).current

  useEffect(() => {

    tabPositionData.initialScrollOffset = isCircularRequired ? width : 0

    initialScrollOffset.value = tabPositionData.initialScrollOffset

    if (currentTabsLength.value > tabsData.length) {
      setActiveTabIndex(Math.min(tabPositionData.activeIndex, tabsData.length - 1))
    } else {
      setActiveTabIndex(tabsData.length - 1)
    }
    currentTabsLength.value = tabsData.length

  }, [tabsData.length])

  const panGesture = useMemo(() => Gesture.Pan()
    .activeOffsetX([-10, 10])
    .activeOffsetY([-1000000, 1000000])
    .enabled(isCircularRequired)
    .onStart(() => {
      offsetX.value = scrollX.value
    })
    .onChange(({ translationX }) => {
      if (currentTabsLength.value > 1) {
        const newValue = translationX + offsetX.value
        if (newValue <= initialScrollOffset.value && newValue >= -(width * currentTabsLength.value)) {
          scrollX.value = newValue
        }
      } })
    .onFinalize(({ velocityX }) => {
      let finalValue = Math.round(scrollX.value / width) * width
      if (Math.abs(velocityX) > 300) {
        if (velocityX > 0) {
          finalValue = Math.round((scrollX.value + width / 2) / width) * width
        } else {
          finalValue = Math.round((scrollX.value - width / 2) / width) * width
        }
      }
      scrollX.value = withSpring(finalValue, { velocity: (velocityX * swipeVelocityMultiplier), overshootClamping: true })
    })
  , [isCircularRequired])

  useAnimatedReaction(
    () => scrollX,
    (scrollX) => {

      if (isCircularRequired) {

        const distanceToEdge = Math.abs(scrollX.value % width)
        if (Math.abs(distanceToEdge) <= 2 || Math.abs(width - distanceToEdge) <= 2) {
          requestAnimationFrame(() => {
            scrollX.value = -(activeIndex.value * width)
            lastTab.value = 0
            firstTab.value = 0
          })
        } else {
          if (scrollX.value > 0) {
            firstTab.value = 0
            lastTab.value = 1
          } else if (scrollX.value < -(width * (currentTabsLength.value - 1))) {
            firstTab.value = 1
            lastTab.value = 0
          } else {
            firstTab.value = 0
            lastTab.value = 0
          }
        }
      }

      const newIndex = (Math.round(-(scrollX.value / width)) + currentTabsLength.value) % currentTabsLength.value
      if (newIndex !== activeIndex.value) {
        runOnJS(setTabPositionData)(newIndex)
      }
    }, [isCircularRequired])

  const animatedStyle = useAnimatedStyle(() => {
    return (
      {
        flexDirection: 'row',
        height: Device.screenHeight,
        transform: [
          { translateX: scrollX.value - initialScrollOffset.value },
        ]
      }
    )
  })

  useImperativeHandle(ref, () => ({ setActiveTabIndex }))

  return useMemo(() => {
    console.log('TAB VIEW RENDERED - REANIMATED GESTURE')

    return (
      <>
        <View style={styles.ScenesContainer}>
          <GestureDetector gesture={panGesture}>
            <Animated.View style={animatedStyle}>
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
                    currentTabsLength={currentTabsLength}
                    firstTab={firstTab}
                    lastTab={lastTab}
                  />)
              })}
              {isCircularRequired ? <View style={styles.EmptyView} /> : null}
            </Animated.View>
          </GestureDetector>
        </View>
        {renderTabs({ position: activeIndex, animationType: 'REANIMATED' })}
      </>
    )
  }, [tabsData.length])
})

export const CustomTabView = React.memo(CustomTabViewComponent)
