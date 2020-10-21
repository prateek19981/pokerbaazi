import * as React from 'react'
import { FunctionComponent as Component, useState } from 'react'
import { StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native'
import { TabsProps } from './tab.props'
import { colors, fonts } from '@theme'

const styles = StyleSheet.create({
  TabBar: {
    flex: 1,
    alignItems: 'center',
    height: 38,
    marginTop: 3,
    backgroundColor: colors.palette.black1C
  } as ViewStyle,

  TabLabelText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20
  } as TextStyle
})

export const CustomisedTabBar: Component<TabsProps> = ({ state, tabs }) => {
  const [currentTabIndex, setCurrentTabIndex] = useState(0)

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        {tabs.map(({ Tab, props }, index) => {
          if (index !== currentTabIndex) return null
          return <Tab key={`tab${index}`} {...props} />
        })}
      </View>
      <View style={{ flexDirection: 'row' }}>
        {state.routes.map((route, index) => {
          const label = route.name
          const isFocused = currentTabIndex === index

          const onPress = (tabIndex) => {
            setCurrentTabIndex(tabIndex)
          }

          return (
            <TouchableOpacity
              key={route.name}
              accessibilityState={isFocused ? { selected: true } : {}}
              onPress={() => onPress(index)}
              style={styles.TabBar}
            >
              <View style={{ justifyContent: 'center', flex: 1 }} >
                <Text style={styles.TabLabelText}>
                  {label}
                </Text>
              </View>
              <View style={{ height: 3, width: 45, borderRadius: 4, backgroundColor: isFocused ? colors.palette.blueE7 : colors.palette.black1C }} />
            </TouchableOpacity>
          )
        })}
      </View>
    </View>
  )
}
