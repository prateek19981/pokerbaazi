import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated, View } from 'react-native'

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

const TabScreen = (props) => {
  const { item, index, currentTabsLength, isCircular, renderScreen, firstTab, lastTab } = props
  const isFirstTab = index === 0
  const isLastTab = index === currentTabsLength - 1

  const style = isFirstTab ? {
    transform: [{
      translateX: Animated.multiply(width * currentTabsLength, firstTab)
    }]
  } : isLastTab ? {
    transform: [{
      translateX: Animated.multiply(-width * currentTabsLength, lastTab)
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

export const CustomTabViewComponent = forwardRef((props: CustomTabViewProps, ref) => {
  const { tabsData, isCircular, renderScreen, renderTabs, onActiveIndexChange } = props

  const isCircularRequired = isCircular && tabsData.length > 1

  const sceneViewContainerRef = useRef(null)
  const scrollX = useRef(new Animated.Value(0)).current
  const offset = useRef(new Animated.Value(0)).current

  const animatedTranslation = useMemo(() => {
    return {
      firstTab: new Animated.Value(0),
      lastTab: new Animated.Value(0),
      firstTabValue: 0,
      lastTabValue: 0
    }
  }, [])

  const tabPositionData = useRef({
    position: Animated.subtract(Animated.divide(scrollX, width), offset),
    activeIndex: 0,
    currentTabsLength: 1,
    isCircularRequired: false,
    initialScrollOffset: 0,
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
  * firstTab : 1 for shifting, 0 for resetting
  * lastTab : 1 for shifting, 0 for resetting
  */
  const shiftTabs = (firstTab = 0, lastTab = 0) => {
    if (animatedTranslation.firstTabValue !== firstTab) {
      animatedTranslation.firstTabValue = firstTab
      animatedTranslation.firstTab.setValue(firstTab)
    }
    if (animatedTranslation.lastTabValue !== lastTab) {
      animatedTranslation.lastTabValue = lastTab
      animatedTranslation.lastTab.setValue(lastTab)
    }
  }

  const onScrollListener = useCallback(({ nativeEvent }) => {
    const scrollX = nativeEvent.contentOffset.x - tabPositionData.initialScrollOffset

    const newIndex = (Math.round(scrollX / width) + tabPositionData.currentTabsLength) % tabPositionData.currentTabsLength

    if (tabPositionData.isCircularRequired) {

      const distanceToEdge = Math.abs(scrollX % width)
      if (Math.abs(distanceToEdge) <= 2 || Math.abs(width - distanceToEdge) <= 2) {
        requestAnimationFrame(() => {
          sceneViewContainerRef.current?.scrollTo({ x: tabPositionData.initialScrollOffset + (tabPositionData.activeIndex * width), animated: false })
          shiftTabs(0, 0)
        })

      } else {
        if (scrollX > (width * (tabPositionData.currentTabsLength - 1))) {
          shiftTabs(1, 0)
        } else if (scrollX < 0) {
          shiftTabs(0, 1)
        } else {
          shiftTabs(0, 0)
        }
      }
    }

    if (newIndex !== tabPositionData.activeIndex) {
      onActiveTabChange(newIndex)
    }

  }, [])

  const onScrollEvent = useRef(
    Animated.event(
      [{ nativeEvent: { contentOffset: { x: scrollX } } }],
      { useNativeDriver: true, listener: onScrollListener }
    ),
  ).current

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

  console.log('TAB VIEW RENDERED - ANIMATED')
  return useMemo(() => {

    return (
      <>
        {renderTabs({ position: tabPositionData.position, reanimated: false })}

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
          {tabsData.map((item, index) => (
            <TabScreen
              key={`tab-view-${index}`}
              item={item}
              index={index}
              currentTabsLength={tabsData.length}
              isCircular={isCircular}
              animatedTranslation={animatedTranslation}
              renderScreen={renderScreen}
              firstTab={animatedTranslation.firstTab}
              lastTab={animatedTranslation.lastTab}
            />
          ))}
          {isCircularRequired ? <View style={styles.EmptyView} /> : null}
        </Animated.ScrollView>
      </>
    )
  }, [tabsData.length])

})

export const CustomTabView = React.memo(CustomTabViewComponent)
