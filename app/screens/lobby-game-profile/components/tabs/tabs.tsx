import React from 'react'
import { Animated, View } from 'react-native'

import { CardView, CustomAnimatedText, CustomTouchableOpacity } from '@components'
import { Device } from '@utils'
import { colors } from '@theme'

import { TabsProps } from './tabs.props'
import { styles } from './tabs.styles'

const windowWidth = Device.screenWidth

export const Tabs: React.FunctionComponent<TabsProps> = (props) => {

  const { state, descriptors, navigation, position } = props

  const TAB_WITH = windowWidth / state.routes.length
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
              canPreventDefault: true
            })

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name)
            }
          }

          const inputRange = state.routes.map((_, i) => i)
          const opacity = position.interpolate({
            inputRange,
            outputRange: inputRange.map(i => (i === index ? 1 : 0.5))
          })

          const getTranslateX = (position, routes, TAB_WITH) => {
            const inputRange = routes.map((_, i) => i)

            const outputRange = routes.reduce((acc, _, i) => {
              if (i === 0) return [0]
              return [...acc, acc[i - 1] + TAB_WITH]
            }, [])

            return position.interpolate({
              inputRange,
              outputRange,
              extrapolate: 'clamp'
            })
          }

          const translateX = state.routes.length > 1 ? getTranslateX(position, state.routes, TAB_WITH) : 0
          const indicatorOpacity = index === 0 ? 1 : 0

          return (
            <CustomTouchableOpacity
              key={`tab-${index}`}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              style={styles.ButtonContainer}
            >
              <CustomAnimatedText style={[styles.TextStyle, { opacity, color: isFocused ? colors.palette.blue67 : colors.palette.grey9E }]}>{label}</CustomAnimatedText>
              <Animated.View style={[{ opacity: indicatorOpacity, transform: [{ translateX }] }, styles.IndicatorStyle]} />
            </CustomTouchableOpacity>
          )
        })}

      </CardView>
    </View>
  )
}
