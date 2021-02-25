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
  const loaderContainerRef = useRef<View>(null)
  const loaderRef = useRef<ActivityIndicator>(null)
  const [activeTab, setActiveTab] = useState(0)

  const { Tab, props } = tabs[activeTab]

  const setLoader = (value: boolean) => {
    if (loaderContainerRef.current && loaderRef.current) {
      if (value) {
        loaderContainerRef.current.setNativeProps({ display: 'flex' })
      } else {
        loaderContainerRef.current.setNativeProps({ display: 'none' })
      }
      loaderRef.current.setNativeProps({ animating: value })
    }
  }

  useEffect(() => {
    tabRefs[activeTab].setNativeProps({ height: '100%' })
    activeTabIndicatorRef[activeTabIndex.current] && activeTabIndicatorRef[activeTabIndex.current].setNativeProps({ backgroundColor: colors.palette.black1C })
    activeTabIndicatorRef[activeTab] && activeTabIndicatorRef[activeTab].setNativeProps({ backgroundColor: colors.palette.blueE7 })
    activeTabIndex.current = activeTab
    onTabPress(activeTab)
    setLoader(false)
  }, [activeTab])

  useEffect(() => {
    return () => { setLoader(false) }
  }, [])

  return (
    <View style={styles.FullFex}>

      <View style={styles.FullFex}>
        <View ref={loaderContainerRef} style={styles.LoaderContainer}>
          <ActivityIndicator ref={loaderRef} color={colors.palette.grey99} size={'large'} animating={false}/>
        </View>
        <View ref={ref => { tabRefs[activeTab] = ref }}>
          <Tab {...props} />
        </View>
      </View>

      <View style={styles.RowDirectionBox}>
        {state.routes.map((route, index) => {
          const label = route.name
          const onPress = (tabIndex: number) => {
            tabIndex !== activeTab &&
            setActiveTab(() => {
              setLoader(true)
              return tabIndex })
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
