import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated } from 'react-native'
import { TabView } from 'react-native-tab-view'

import { Device } from '@utils'

import { CustomTabViewProps } from './custom-tab-view.props'

const width = Device.screenWidth

export const CustomTabViewComponent = forwardRef((props: CustomTabViewProps, ref) => {
  const { tabsData, renderScreen, renderTabs, onActiveIndexChange } = props

  const [activeIndex, setActiveIndex] = useState(0)
  const indexListenerEnabled = useRef(true)

  const tabPositionData = useRef({
    position: new Animated.Value(0),
    activeIndex: 0,
    currentTabsLength: 1,
  }).current

  const setActiveTabIndex = useRef((index, animated = true, force = false) => {
    setActiveIndex(index)
    if ((index !== tabPositionData.activeIndex) || force) {
      tabPositionData.activeIndex = index
      onActiveIndexChange?.(tabPositionData.activeIndex)
    }
  }).current

  const onIndexChange = useRef((index, animated = true, force = false) => {
    if (indexListenerEnabled.current) {
      setActiveTabIndex(index)
    }
  }).current

  useEffect(() => {

    indexListenerEnabled.current = false
    if (tabPositionData.currentTabsLength > tabsData.length) {
      setActiveTabIndex(Math.min(tabPositionData.activeIndex, tabsData.length - 1), false, true)
    } else {
      setActiveTabIndex(tabsData.length - 1, false, false)
    }
    tabPositionData.currentTabsLength = tabsData.length

  }, [tabsData.length])

  const renderScene = (data) => {
    return renderScreen({ item: data.route })
  }

  useImperativeHandle(ref, () => ({ setActiveTabIndex }))

  console.log('TAB VIEW RENDERED - DEFAULT', { activeIndex })

  return useMemo(() => {
    console.log('TAB VIEW RENDERED', { activeIndex })
    return (
      <TabView
        navigationState={{ index: activeIndex, routes: tabsData }}
        renderScene={renderScene}
        onIndexChange={onIndexChange}
        initialLayout={{ width }}
        renderTabBar={({ position }) => renderTabs({ position, animationType: 'NONE' })}
        onSwipeStart={() => { indexListenerEnabled.current = true }}
      />
    )
  }, [tabsData.length, activeIndex])

})

export const CustomTabView = React.memo(CustomTabViewComponent)
