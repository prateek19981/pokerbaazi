import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import { View } from 'react-native'
import { PanGestureHandler } from 'react-native-gesture-handler'
import Animated, {
  runOnJS,
  useAnimatedGestureHandler,
  useAnimatedReaction,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'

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

  const circularRequired = useSharedValue(false, true)

  const position = useDerivedValue(() => -(scrollX.value / width))

  const tabPositionData = useRef({
    activeIndex: 0,
    initialScrollOffset: 0,
    isCircularRequired: false,
  }).current

  const setActiveTabIndex = useRef((index, animated = true) => {
    activeIndex.value = index
    scrollX.value = -(index * width)

    if (index !== tabPositionData.activeIndex) {
      tabPositionData.activeIndex = index
      onActiveIndexChange?.(tabPositionData.activeIndex)
    }

  }).current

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

  const onGestureEvent = useAnimatedGestureHandler({
    onStart: (_, ctx:any) => {
      ctx.startX = scrollX.value
    },
    onActive: (event, ctx) => {
      if (currentTabsLength.value > 1) {
        const newValue = event.translationX + ctx.startX
        if (newValue <= initialScrollOffset.value && newValue >= -(width * currentTabsLength.value)) {
          scrollX.value = newValue
        }
      }
    },
    onEnd: (event) => {
      let finalValue = Math.round(scrollX.value / width) * width
      let duration
      if (Math.abs(event.velocityX) > 300) {
        if (event.velocityX > 0) {
          finalValue = Math.round((scrollX.value + width / 2) / width) * width
        } else {
          finalValue = Math.round((scrollX.value - width / 2) / width) * width
        }
        duration = (finalValue - scrollX.value) / (event.velocityX / 500)
      }
      scrollX.value = withTiming(finalValue, duration ? { duration } : undefined)
    },
  })

  useAnimatedReaction(
    () => scrollX,
    (scrollX) => {

      if (circularRequired.value) {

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
        tabPositionData.activeIndex = newIndex
        activeIndex.value = newIndex
        runOnJS(onActiveIndexChange)(newIndex)
      }
    })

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
        {renderTabs({ position, reanimated: true })}

        <PanGestureHandler
          onGestureEvent={onGestureEvent}
          enabled={isCircularRequired}
          activeOffsetX={[-10, 10]}
          activeOffsetY={[-1000000, 1000000]}
        >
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
        </PanGestureHandler>
      </>
    )
  }, [tabsData.length])
})

export const CustomTabView = React.memo(CustomTabViewComponent)
