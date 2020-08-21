import React, { useState } from 'react'
import {
  View,
  TouchableOpacity,
  Image,
  Text,
} from 'react-native'
import Animated from 'react-native-reanimated'
import { DrawerActions } from '@react-navigation/native'

import { colors } from '@theme'

import { tableDimensions } from '../../adjuster'

import { TabBarProps } from './tab-bar.props'
import { styles } from './tab-bar.styles'

const menu = require('./assets/menu.png')
const tableSwitchGlow = require('./assets/table-switch-glow.png')
const plus = require('./assets/plus.png')
const stats = require('./assets/stats.png')

const tabWidth = 79 * tableDimensions.ratio

const {
  interpolate,
  multiply,
  Extrapolate,
} = Animated

export const TabBar: React.FunctionComponent<TabBarProps> = ({ state, navigation, position, onCreateTable }) => {
  const [isCrossFadeAnim, triggerCrossFadeAnim] = useState<boolean>(true)

  const onOpenDrawer = () => {
    navigation.dispatch(DrawerActions.toggleDrawer())
  }

  const onOpenTableStats = () => {
    navigation.navigate('TableModalGameTableStats')
  }

  const onPressButton = (route) => {
    const event = navigation.emit({
      type: 'tabPress',
      target: route.key,
      canPreventDefault: true,
    })

    if (!event.defaultPrevented) {
      navigation.navigate(route.name)
    }
  }

  const translateX = isCrossFadeAnim
    ? multiply(position, tabWidth)
    : state.index * tabWidth

  return (
    <View style={styles.Container}>
      <TouchableOpacity onPress={onOpenDrawer} >
        <Image
          style={styles.Icon}
          source={menu}
        />
      </TouchableOpacity>
      <View style={styles.ButtonsContainer}>
        <Animated.Image
          style={[
            styles.ButtonShadow,
            { transform: [{ translateX }] },
          ]}
          source={tableSwitchGlow}
        />
        {state.routes.map((route, index) => {
          const isFocused = state.index === index

          const opacity = interpolate(position, {
            inputRange: [index - 1, index, index + 1],
            outputRange: [0.5, 1, 0.5],
            extrapolate: Extrapolate.CLAMP,
          })

          return (
            <TouchableOpacity
              key={`tab-${index}`}
              activeOpacity={1}
              disabled={isFocused}
              onPress={() => onPressButton(route)}
              style={styles.ButtonTab}
            >
              {/* {index === 1 && (<Image style={styles.IconWarning} source={images.warning} />)} */}
              <Animated.Text style={{ opacity, color: colors.palette.white }}>
                 Table {index + 1}
              </Animated.Text>
            </TouchableOpacity>
          )
        })}
        {state.routes.length < 3 && (
          <TouchableOpacity
            style={styles.ButtonTab}
            onPress={onCreateTable}
          >
            <Image style={styles.IconPlus} source={plus}/>
            <Text style={styles.ButtonTitle}>Join Similar</Text>
          </TouchableOpacity>
        )}
      </View>
      <TouchableOpacity onPress={onOpenTableStats} >
        <Image
          style={styles.Icon}
          source={stats}
        />
      </TouchableOpacity>
    </View>
  )
}
