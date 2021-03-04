import * as React from 'react'
import { FunctionComponent as Component, useEffect, useRef, useState } from 'react'
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native'
import { TabsProps } from './tab.props'
import { colors, fonts } from '@theme'
import { styles } from './tab.style'

export const CustomisedTabBar: Component<TabsProps> = ({ state, tabs, onTabPress }) => {
  const tabRefs = useRef<Array<View>>([]).current
  const activeTabIndicatorRef = useRef<Array<View>>([]).current
  const activeTabIndex = useRef(0)

  return (
    <View style={styles.FullFex}>

      <View style={styles.FullFex}>
        {tabs.map(({ Tab, props }, index) => {
          return (
            <View key={`tab${index}`} ref={ref => { tabRefs[index] = ref }} style={{ height: '100%' }} >
              <Tab {...props} />
            </View>
          )
        })}
      </View>

      <View style={styles.RowDirectionBox}>
        {state.routes.map((route, index) => {
          const label = route.name
          const onPress = (tabIndex: number) => {
            tabRefs[activeTabIndex.current].setNativeProps({ display: 'none' })
            activeTabIndicatorRef[activeTabIndex.current].setNativeProps({ backgroundColor: colors.palette.black1C })
            tabRefs[tabIndex].setNativeProps({ display: 'flex' })
            activeTabIndicatorRef[tabIndex].setNativeProps({ backgroundColor: colors.palette.blueE7 })
            activeTabIndex.current = tabIndex
            onTabPress(tabIndex)
          }

          return (
            <TouchableOpacity
              key={route.name}
              onPress={() => { onPress(index) }}
              style={styles.TabBar}
              activeOpacity={0.6}
            >
              <View style={styles.TabLabelContainer}>
                <Text style={styles.TabLabelText}>
                  {label}
                </Text>
              </View>
              <View
                ref={ref => { activeTabIndicatorRef[index] = ref }}
                style={[styles.ActiveTabIndicator,
                  {
                    backgroundColor:
                      index === activeTabIndex.current
                        ? colors.palette.blueE7
                        : colors.palette.black1C
                  }]}
              />
            </TouchableOpacity>
          )
        })}
      </View>
    </View>
  )
}
