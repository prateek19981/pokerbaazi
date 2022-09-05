import React from 'react'
import { Animated, View } from 'react-native'

import { CardView, CustomAnimatedText, CustomTouchableOpacity, TinyCarousel } from '@components'
import { Device } from '@utils'
import { useStores } from '@models'

import { TabsProps } from './tabs.props'
import { styles } from './tabs.styles'

const windowWidth = Device.screenWidth

const getPracticeTabLabel = (index) => {
  switch (index) {
    case 0:
      return "Free Entry Tournaments"
    case 1:
      return "Practice Games"
    default:
      return "Free Entry Tournaments"
  }
}

export const Tabs: React.FunctionComponent<TabsProps> = (props) => {
  const {
    state,
    descriptors,
    navigation,
    position,
  } = props

  const TAB_WITH = windowWidth / state.routes.length
  const store = useStores()

  return (
    <View>
      <CardView style={styles.Container}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key]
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
          const opacity = position.interpolate({
            inputRange,
            outputRange: inputRange.map(i => (i === index ? 1 : 0.5)),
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
              extrapolate: 'clamp',
            })
          }

          const translateX = state.routes.length > 1 ? getTranslateX(position, state.routes, TAB_WITH) : 0

          return (
            <CustomTouchableOpacity
              key={`tab-${index}`}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              style={styles.ButtonContainer}
            >
              <CustomAnimatedText style={[styles.LabelStyle, { opacity }]}>{getPracticeTabLabel(index)}</CustomAnimatedText>
              <Animated.View style={[{ opacity: index === 0 ? 1 : 0, transform: [{ translateX }] }, styles.IndicatorStyle]} />
            </CustomTouchableOpacity>
          )
        })}
      </CardView>

      <View style={styles.CarouselContainer}>
        <TinyCarousel tournamentBanners={store?.AppConfigStore?.freerRollList} />
      </View>

    </View>
  )
}
