import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import Animated from 'react-native-reanimated'

import { TabsProps } from './tabs.props'
import { styles } from './tabs.styles'
import { Device } from '@utils'
import { useStores } from '@models'
import { CardView } from '@components'
import { fonts } from '@theme'

const windowWidth = Device.screenWidth
const BUTTON_ACTIVE_OPACITY = 0.6

const { multiply, Extrapolate } = Animated

export const Tabs: React.FunctionComponent<TabsProps> = ({
  state,
  descriptors,
  navigation,
  position,
  tables,
  setTables,
}) => {
  const TAB_WITH = windowWidth / state.routes.length
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  // const rootStore = useStores()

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

          const getTranslateX = (position, routes, TAB_WITH) => {
            const inputRange = routes.map((_, i) => i)

            const outputRange = routes.reduce((acc, _, i) => {
              if (i === 0) return [0]
              return [...acc, acc[i - 1] + TAB_WITH]
            }, [])

            return Animated.interpolate(position, {
              inputRange,
              outputRange,
              extrapolate: Extrapolate.CLAMP,
            })
          }

          const translateX = state.routes.length > 1 ? getTranslateX(position, state.routes, TAB_WITH) : 0

          return (
            <TouchableOpacity
              key={`tab-${index}`}
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              // Commented out since TypeScript was complaining.
              // accessibilityStates={isFocused ? ['selected'] : []}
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
