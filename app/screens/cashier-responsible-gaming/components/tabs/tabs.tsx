import React, { useState } from 'react'
import { TouchableOpacity, View, Image, Text } from 'react-native'
import Animated from 'react-native-reanimated'
import { TabsProps } from './tabs.props'
import { styles } from './tabs.styles'
import { Device } from '@utils'
import { useStores } from '@models'
import { CardView } from '../../../../components'
import { colors, Icon } from '@theme'

const Care = require('../../assets/care/Care.png')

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
  const [route, setRoute] = useState(state.routes?.[0]?.name || '')
  const TAB_WITH = windowWidth / state.routes.length
  const store = useStores()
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
              setRoute(route.name)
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
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              style={styles.ButtonContainer}
            >
              <Animated.Text style={[styles.TextStyle, { opacity, color: colors.palette[isFocused ? 'blue67' : 'grey9E'] }]}>{label}</Animated.Text>
              <Animated.View
                style={[{ opacity: index === 0 ? 1 : 0, transform: [{ translateX }] }, styles.IndicatorStyle]}
              />
            </TouchableOpacity>
          )
        })}
      </CardView>
      <View style={styles.UpperInnerContainer}>
        <View style={styles.RowCenter}>
          <Text style={styles.HaederText}>{route}</Text>
          <Icon name={'info-icon-big'} size={14} color={colors.palette.grey90} />
        </View>
        <View style={styles.RowCenter}>
          <Image source={Care} />
          <Text style={[styles.HaederText, styles.BazeCareText]}>Baazi Care</Text>
          <Icon name={'ios-arrow-forward'} size={10} color={colors.palette.blue67} />
        </View>
      </View>
    </View>
  )
}
