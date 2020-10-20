import * as React from 'react'
import { FunctionComponent as Component } from 'react'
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

export const CustomisedTabBar: Component<TabsProps> = ({ state, descriptors, navigation }) => {
  const focusedOptions = descriptors[state.routes[state.index].key].options
  if (focusedOptions.tabBarVisible === false) {
    return null
  }

  return (
    <View style={{ flexDirection: 'row' }}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key]
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name

        const isFocused = state.index === index

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          })

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name)
          }
        }

        return (
          <TouchableOpacity
            key={route.name}
            accessibilityState={isFocused ? { selected: true } : {}}
            onPress={onPress}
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
  )
}
