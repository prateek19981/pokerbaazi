import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import Animated from 'react-native-reanimated'

import { CardView } from '@components'
import { Device } from '@utils'
import { fonts } from '@theme'

import { TabsProps } from './tabs.props'
import { styles } from './tabs.styles'

const windowWidth = Device.screenWidth
const BUTTON_ACTIVE_OPACITY = 0.6

export const Tabs: React.FunctionComponent<TabsProps> = (props) => {
  const { state, descriptors, navigation, position } = props

  return (
    <View>
      <CardView style={styles.Container}>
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

          const inputRange = state.routes.map((_, i) => i)
          const opacity = Animated.interpolate(position, {
            inputRange,
            outputRange: inputRange.map(i => (i === index ? 1 : 0.5)),
          })
          return (
            <TouchableOpacity
              key={`tab-${index}`}
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              style={[styles.ButtonContainer, { width: index === 0 ? windowWidth / 2.5 : windowWidth / 5 }]}
            >
              <Animated.Text style={[styles.TextStyle, { opacity, fontFamily: isFocused ? fonts.medium : fonts.regular }]}>{label}</Animated.Text>
              <Animated.View
                style={[{ opacity: index === state.index ? 1 : 0 }, styles.IndicatorStyle]}
              />
            </TouchableOpacity>
          )
        })}
      </CardView>
    </View>
  )
}
