import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import { View } from 'react-native'
import Animated, { runOnJS, useAnimatedScrollHandler, useAnimatedStyle, useDerivedValue, useSharedValue } from 'react-native-reanimated'

import { Device } from '@utils'

import { styles } from './custom-tab-view.styles'
import { LOBBY_ID } from '@constants'

const width = Device.screenWidth

interface CustomTabViewProps {
  tabsData: any[]
  renderScreen: (props) => React.ReactElement
  renderTabs: (props) => React.ReactElement
  onActiveIndexChange: (index) => void
  isCircular?: boolean
}

const TabScreen = React.memo((props:any) => {
  const { item, index, isCircular, renderScreen, isFirstTab, isLastTab, swipeActive, currentTabsLength, firstTab, lastTab } = props

  const firstTabAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{
        translateX: swipeActive.value * (width * currentTabsLength.value) * firstTab.value
      }]
    }
  }, [])

  const lastTabAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{
        translateX: swipeActive.value * (-width * currentTabsLength.value) * lastTab.value
      }]
    }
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

  const sceneViewContainerRef = useRef(null)
  const scrollX = useSharedValue(0)
  const scrollStartOffset = useSharedValue(0)
  const initialScrollOffset = useSharedValue(0)
  const swipeActive = useSharedValue(0)
  const firstTab = useSharedValue(0)
  const lastTab = useSharedValue(0)
  const currentTabsLength = useSharedValue(1)
  const activeIndex = useSharedValue(0)

  const gestureActive = useSharedValue(false)
  const circularRequired = useSharedValue(false)

  const position = useDerivedValue(() => scrollX.value / width)

  const tabPositionData = useRef({
    activeIndex: 0,
    isCircularRequired: false,
  }).current

  const setActiveTabIndex = useRef((index, animated = true) => {

    if (index !== tabPositionData.activeIndex) {
      tabPositionData.activeIndex = index
      activeIndex.value = index
      onActiveIndexChange?.(tabPositionData.activeIndex)
    }
    if (!gestureActive.value && tabPositionData.isCircularRequired) {
      requestAnimationFrame(() => {
        sceneViewContainerRef.current?.scrollTo({
          x: initialScrollOffset.value + (index * width),
          animated: animated && index !== tabPositionData.activeIndex,
        })
      })
    }
  }).current

  const resetValues = () => {
    requestAnimationFrame(() => {

      swipeActive.value = 0
      sceneViewContainerRef.current?.scrollTo({
        x: initialScrollOffset.value + (activeIndex.value * width),
        animated: false
      })

      lastTab.value = 0
      firstTab.value = 0

    })
  }

  const onActiveTabChange = (index) => {
    tabPositionData.activeIndex = index
    activeIndex.value = index
    onActiveIndexChange?.(tabPositionData.activeIndex)
  }

  const onScrollEvent = useAnimatedScrollHandler({

    onBeginDrag: (event) => {
      swipeActive.value = 1
      const startX = Math.round(event.contentOffset.x / width) * width
      scrollStartOffset.value = Math.min(Math.max(startX - initialScrollOffset.value, 0), width * currentTabsLength.value)
      gestureActive.value = true
    },

    onScroll: (event) => {
      scrollX.value = event.contentOffset.x - initialScrollOffset.value

      const newIndex = (Math.round(scrollX.value / width) + currentTabsLength.value) % currentTabsLength.value
      if (newIndex !== activeIndex.value) {
        runOnJS(onActiveTabChange)(newIndex)
      }

      if (circularRequired.value) {

        if (Math.ceil(Math.abs(scrollX.value)) % Math.ceil(width) === 0) {

          runOnJS(resetValues)()

        } else if (scrollX.value !== scrollStartOffset.value) {

          if (scrollX.value > scrollStartOffset.value) {
            lastTab.value = 0
            if (Number((scrollStartOffset.value / width).toFixed()) >= (currentTabsLength.value - 1)) {
              firstTab.value = 1
            } else {
              firstTab.value = 0
            }
          } else {
            firstTab.value = 0
            if (+String(scrollStartOffset.value).split('.')[0] === 0) {
              lastTab.value = 1
            } else {
              lastTab.value = 0
            }
          }
        }
      }
    },

    onEndDrag: () => {
      gestureActive.value = false
    }

  }, [tabsData.length, isCircular])

  useEffect(() => {

    tabPositionData.isCircularRequired = isCircular && tabsData.length > 1
    circularRequired.value = tabPositionData.isCircularRequired
    initialScrollOffset.value = tabPositionData.isCircularRequired ? width : 0

    if (currentTabsLength.value > tabsData.length) {
      setActiveTabIndex(Math.min(tabPositionData.activeIndex, tabsData.length - 1), false)
    } else {
      setActiveTabIndex(tabsData.length - 1, false)
    }
    currentTabsLength.value = tabsData.length

  }, [tabsData.length])

  const isTutorial = () => {
    return tabsData.find((table) => table.lobbyId === LOBBY_ID.TUTORIAL)?.isTutorial
  }

  useImperativeHandle(ref, () => ({ setActiveTabIndex }))

  return useMemo(() => {

    return (
      <>
        {isTutorial() ? null : renderTabs({ position })}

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
          onScrollBeginDrag={isCircularRequired ? onScrollEvent : null}
          onScrollEndDrag={isCircularRequired ? onScrollEvent : null}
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
                swipeActive={swipeActive}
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
