import React from 'react'
import {
  View,
  TouchableOpacity,
} from 'react-native'
import Animated from 'react-native-reanimated'
import { TabsProps } from './tabs.props'
import { styles } from './tabs.styles'
import { Device } from '../../../../utils'

import AllActiveIcon from '../../assets/all-active-icon.svg'
import SatellitesIcon from '../../assets/satellites-icon.svg'
import NpsIcon from '../../assets/nps-icon.svg'
import PplIcon from '../../assets/ppl-icon.svg'
import { useStores } from '../../../../models'
import { Header } from 'react-native-elements'
import { IconHeader } from '../../../../components/icon-header/icon-header'
import { TinyCarousel } from '../tiny-carousel/tiny-carousel'
import { FilterButtons } from '../filter-buttons/filter-buttons'

const getIcon = (index) => {
  switch (index) {
    case 0: return (<AllActiveIcon />)
    case 1: return (<SatellitesIcon />)
    case 2: return (<NpsIcon />)
    case 3: return (<PplIcon />)
    default: return (<AllActiveIcon />)
  }
}

const windowWidth = Device.screenWidth
const BUTTON_ACTIVE_OPACITY = 0.6

const {
  multiply,
  Extrapolate,
} = Animated

export const Tabs: React.FunctionComponent<TabsProps> = ({ state, descriptors, navigation, position, tables, setTables }) => {
  const TAB_WITH = windowWidth / state.routes.length
  const rootStore = useStores()

  const sideLeft = () => (
    <IconHeader onPress={() => navigation.navigate('LobbyNavigator')} icon="back" style={styles.IconBack} />
  )

  const sideRight = () => (
    <View style={styles.HeaderActions}/>
  )

  return (
    <View>
      <Header
        containerStyle={styles.HeaderView}
        leftComponent={sideLeft()}
        centerComponent={{ text: 'Tournaments', style: styles.TitleText }}
        rightComponent={sideRight()}
      />
      <View style={styles.TabsContainer}>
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
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              accessibilityStates={isFocused ? ['selected'] : []}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              style={styles.ButtonContainer}
            >
              {getIcon(index)}
              <Animated.Text style={[styles.TextStyle, { opacity }]}>
                {label}
              </Animated.Text>
              <Animated.View
                style={[{ opacity: index === 0 ? 1 : 0, transform: [{ translateX }] }, styles.IndicatorStyle]}
              />
            </TouchableOpacity>
          )
        })}
      </View>
      <FilterButtons filterOfTourney={rootStore.TourneyStore.tourney.filterDetails} filterDetails={rootStore.CashGameStore.groups.filterDetails} />
      <TinyCarousel />
    </View>
  )
}
