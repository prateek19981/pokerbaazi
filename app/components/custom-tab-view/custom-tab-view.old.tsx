import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated, View } from 'react-native'

import { Device } from '@utils'

import { styles } from './custom-tab-view.styles'
import { useStores } from '@models'

const fixedToDecimal = (number) => +String(number).split('.')[0]

const width = Device.screenWidth

interface CustomTabViewProps {
  tabsData: any[]
  renderScreen: (props) => React.ReactElement
  renderTabs: (props) => React.ReactElement
  onActiveIndexChange: (index) => void
  isCircular?: boolean
}

export const CustomTabViewComponent = forwardRef((props: CustomTabViewProps, ref) => {
  const { tabsData, isCircular, renderScreen, renderTabs, onActiveIndexChange } = props

  const isCircularRequired = isCircular && tabsData.length > 1

  const sceneViewContainerRef = useRef(null)
  const scrollX = useRef(new Animated.Value(0)).current
  const swipeActive = useRef(new Animated.Value(0)).current

  const store = useStores()

  const animatedTranslation = useMemo(() => {
    return {
      firstTab: new Animated.Value(0),
      lastTab: new Animated.Value(0)
    }
  }, [])

  const tabPositionData = useRef({
    position: Animated.divide(scrollX, width),
    activeIndex: 0,
    currentTabsLength: 1,
    isCircularRequired: false,
    scrollOffset: 0,
    scrollStartOffset: 0,
    isGestureActive: false,
  }).current

  const setActiveTabIndex = useRef((index, animated = true) => {
    if (index !== tabPositionData.activeIndex) {
      tabPositionData.activeIndex = index
      onActiveIndexChange?.(tabPositionData.activeIndex)
    }
    if (!tabPositionData.isGestureActive && tabPositionData.isCircularRequired) {
      requestAnimationFrame(() => {
        sceneViewContainerRef.current.scrollTo({
          x: tabPositionData.scrollOffset + (index * width),
          animated,
        })
      })
    }
  }).current

  const resetValues = () => {
    requestAnimationFrame(() => {
      if (!tabPositionData.isGestureActive) {
        swipeActive.setValue(0)
        sceneViewContainerRef.current.scrollTo({
          x: tabPositionData.scrollOffset + (tabPositionData.activeIndex * width),
          animated: false
        })
        animatedTranslation.firstTab.setValue(0)
        animatedTranslation.lastTab.setValue(0)
      }
    })
  }

  const onScrollListener = ({ nativeEvent }) => {
    const scrollX = nativeEvent.contentOffset.x - tabPositionData.scrollOffset

    const newIndex = (Math.round(scrollX / width) + tabPositionData.currentTabsLength) % tabPositionData.currentTabsLength

    if (newIndex !== tabPositionData.activeIndex) {
      tabPositionData.activeIndex = newIndex
      onActiveIndexChange?.(tabPositionData.activeIndex)
    }

    if (tabPositionData.isCircularRequired) {

      if (Math.ceil(scrollX) % Math.ceil(width) === 0) {

        resetValues()

      } else if (scrollX !== tabPositionData.scrollStartOffset) {

        if (scrollX > tabPositionData.scrollStartOffset) {
          animatedTranslation.lastTab.setValue(0)
          if (Number((tabPositionData.scrollStartOffset / width).toFixed()) >= (tabPositionData.currentTabsLength - 1)) {
            animatedTranslation.firstTab.setValue(1)
          } else {
            animatedTranslation.firstTab.setValue(0)
          }
        } else {
          animatedTranslation.firstTab.setValue(0)
          if (fixedToDecimal(tabPositionData.scrollStartOffset) === 0) {
            animatedTranslation.lastTab.setValue(1)
          } else {
            animatedTranslation.lastTab.setValue(0)
          }
        }
      }
    }
  }

  const onScrollBeginDragListener = ({ nativeEvent }) => {
    swipeActive.setValue(1)
    tabPositionData.scrollStartOffset = nativeEvent.contentOffset.x - tabPositionData.scrollOffset
    tabPositionData.isGestureActive = true
  }

  const onScrollEndDrag = () => {
    tabPositionData.isGestureActive = false
  }

  const onScrollEvent = useRef(
    Animated.event(
      [{ nativeEvent: { contentOffset: { x: scrollX } } }],
      { useNativeDriver: true, listener: onScrollListener }
    ),
  ).current

  useEffect(() => {

    tabPositionData.currentTabsLength = tabsData.length
    tabPositionData.isCircularRequired = isCircular && tabsData.length > 1
    tabPositionData.scrollOffset = tabPositionData.isCircularRequired ? width : 0
    setActiveTabIndex(Math.min(tabPositionData.activeIndex, tabPositionData.currentTabsLength - 1), false)

  }, [tabsData.length])

  const TabScreen = ({ item, index }) => {
    const isFirstTab = index === 0
    const isLastTab = index === tabsData.length - 1

    const style = isFirstTab ? {
      transform: [{
        translateX: Animated.multiply(swipeActive, Animated.multiply(width * tabsData.length, animatedTranslation.firstTab))
      }]
    } : isLastTab ? {
      transform: [{
        translateX: Animated.multiply(swipeActive, Animated.multiply(-width * tabsData.length, animatedTranslation.lastTab))
      }]
    } : null

    if (isCircular) {
      return (
        <Animated.View style={style}>
          {renderScreen({ item, index })}
        </Animated.View>
      )
    } else {
      return renderScreen({ item, index })
    }
  }

  const isTutorial = () => {
    const table = store.PokerTables.activeTable
    return table?.isTutorial
  }
  useImperativeHandle(ref, () => ({ setActiveTabIndex }))

  console.log('TAB VIEW RENDERED')

  return (
    <>
      {isTutorial() ? null : renderTabs({ position: tabPositionData.position })}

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
        onScrollBeginDrag={isCircularRequired ? onScrollBeginDragListener : null}
        onScrollEndDrag={isCircularRequired ? onScrollEndDrag : null}
      >
        {isCircularRequired ? <View style={styles.EmptyView} /> : null}
        {tabsData.map((item, index) => <TabScreen key={`tab-view-${index}`} item={item} index={index}/>)}
        {isCircularRequired ? <View style={styles.EmptyView} /> : null}
      </Animated.ScrollView>
    </>
  )
})

export const CustomTabView = React.memo(CustomTabViewComponent)
