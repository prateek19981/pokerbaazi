import React, { useState } from 'react'
import {
  View,
  TouchableOpacity,
  Image,
  Text, Easing,
} from 'react-native'
import Animated from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native'
import { TouranmentTabBarProps } from './touranment-tab-bar.props'
import { styles } from './touranment-tab-bar.styles'
import { Device } from '../../../../utils'

import AllActiveIcon from '../../assets/all-active-icon.svg'
import SatellitesIcon from '../../assets/satellites-icon.svg'
import NpsIcon from '../../assets/nps-icon.svg'
import PplIcon from '../../assets/ppl-icon.svg'

const getIcon = (index) => {
  switch (index) {
    case 1: return (<AllActiveIcon />)
    case 2: return (<SatellitesIcon />)
    case 3: return (<NpsIcon />)
    case 4: return (<PplIcon />)
    default: return (<AllActiveIcon />)
  }
}

const windowWidth = Device.screenWidth

const {
  multiply,
  Extrapolate,
} = Animated

export const TournamentTabBar: React.FunctionComponent<TouranmentTabBarProps> = ({ state, descriptors, navigation, position, tables, setTables }) => {
  const TAB_WITH = windowWidth / state.routes.length
  return (
    <View style={{ flexDirection: 'row', height: 80 }}>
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
          const translateX = Animated.interpolate(position, {
            inputRange,
            outputRange,
            extrapolate: Extrapolate.CLAMP,
          })
          return translateX
        }

        const translateX = state.routes.length > 1 ? getTranslateX(position, state.routes, TAB_WITH) : 0

        return (
          <TouchableOpacity
            key={`tab-${index}`}
            accessibilityStates={isFocused ? ['selected'] : []}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            style={{ flex: 1, height: 60, alignItems: "center", justifyContent: "center" }}
          >
            {getIcon(index)}
            <Animated.Text style={{ opacity }}>
              {label}
            </Animated.Text>
            <Animated.View
              style={{ opacity: index === 0 ? 1 : 0, transform: [{ translateX }], backgroundColor: 'blue', height: 2, width: 50 }}
            />
          </TouchableOpacity>
        )
      })}
    </View>
  )
}
