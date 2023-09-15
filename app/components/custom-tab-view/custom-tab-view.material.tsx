import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { CustomTabViewProps } from './custom-tab-view.props'
import { useNavigation } from '@react-navigation/native'
import { Device } from '@utils'
import { colors } from '@theme'

const TabView = createMaterialTopTabNavigator()
const TabsScreenOptions = {
  lazy: false,
  headerShown: false,
  swipeEnabled: true,
  animationEnabled: true,
}
const InitialLayout = {
  width: Device.screenWidth,
  height: Device.screenHeight
}
const SceneContainerStyle = {
  backgroundColor: colors.palette.black00
}
export const CustomTabViewComponent = forwardRef((props: CustomTabViewProps, ref) => {
  const { tabsData, renderScreen, renderTabs, onActiveIndexChange } = props

  const navigation = useNavigation()

  const tabPositionData = useRef({
    activeIndex: 0,
    currentTabsLength: 1,
  }).current

  const setActiveTabIndex = useCallback((index, animated = true, force = false) => {
    navigation.navigate(tabsData[index]?.id)
  }, [tabsData])

  useEffect(() => {

    if (tabPositionData.currentTabsLength > tabsData.length) {
      setActiveTabIndex(Math.min(tabPositionData.activeIndex, tabsData.length - 1), false, true)
    } else {
      setActiveTabIndex(tabsData.length - 1, false, false)
    }
    tabPositionData.currentTabsLength = tabsData.length

  }, [tabsData.length])

  useImperativeHandle(ref, () => ({ setActiveTabIndex }))

  console.log('TAB VIEW RENDERED - MATERIAL')

  return useMemo(() => {
    console.log('TAB VIEW RENDERED')
    return (
      <TabView.Navigator
        tabBar={(props) => renderTabs({ animationType: 'NONE', activeIndex: props.state.index })}
        screenOptions={TabsScreenOptions}
        sceneContainerStyle={SceneContainerStyle}
        initialLayout={InitialLayout}
      >
        {
          tabsData.map(data => (
            <TabView.Screen
              name={data.id}
              key={data.id}
              listeners={{
                state: e => {
                  onActiveIndexChange(e.data.state.index)
                }
              }}
            >
              {() => renderScreen({ item: data })}
            </TabView.Screen>)
          )
        }
      </TabView.Navigator>
    )
  }, [tabsData.length])

})

export const CustomTabView = React.memo(CustomTabViewComponent)
