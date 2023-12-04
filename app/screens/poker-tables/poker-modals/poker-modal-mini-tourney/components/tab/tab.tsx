import React, { FunctionComponent, useRef } from 'react'
import { View } from 'react-native'

import { CustomText, CustomTouchableOpacity } from '@components'
import { colors } from '@theme'
import { ErrorHandler } from '@services'

import { TabsProps } from './tab.props'
import { styles } from './tab.style'

export const CustomisedTabBar: FunctionComponent<TabsProps> = ({ state, tabs, onTabPress }) => {
  const tabRefs = useRef<Array<View>>([]).current
  const activeTabIndicatorRef = useRef<Array<View>>([]).current
  const activeTabIndex = useRef(0)

  return (
    <View style={styles.FullFex}>
      <View style={styles.RowDirectionBox}>
        {state.routes.map((route: { name: string }, index: number) => {
          const label = route.name
          const onPress = () => {
            tabRefs[activeTabIndex.current].setNativeProps({ display: 'none' })
            activeTabIndicatorRef[activeTabIndex.current]?.setNativeProps({ backgroundColor: colors.palette.black1C })
            tabRefs[index]?.setNativeProps({ display: 'flex' })
            activeTabIndicatorRef[index]?.setNativeProps({ backgroundColor: colors.palette.blueE7 })
            activeTabIndex.current = index
            onTabPress(index)
            ErrorHandler.addBreadcrumb(`PokerModalMiniTourney tab press index: ${index}, name: ${label}`)
          }

          return (
            <CustomTouchableOpacity key={route.name} onPress={onPress} style={styles.TabBar} activeOpacity={1}>
              <View style={styles.TabLabelContainer} >
                <CustomText style={styles.TabLabelText}>{label}</CustomText>
              </View>
              <View ref={ref => { activeTabIndicatorRef[index] = ref }} style={[styles.ActiveTabIndicator, { backgroundColor: index === activeTabIndex.current ? colors.palette.blueE7 : colors.palette.black1C }]} />
            </CustomTouchableOpacity>
          )
        })}
      </View>
      <View style={styles.FullFex}>
        {tabs.map(({ Tab, props }, index: number) => {
          return (
            <View key={`tab${index}`} ref={ref => { tabRefs[index] = ref }} style={index === activeTabIndex.current ? styles.ScreenContainerFlex : styles.ScreenContainerNone} >
              <Tab {...props} />
            </View>
          )
        })}
      </View>
    </View>
  )
}
