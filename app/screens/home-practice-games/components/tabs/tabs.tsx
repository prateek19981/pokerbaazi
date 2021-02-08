import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import Animated from 'react-native-reanimated'
import { TabsProps } from './tabs.props'
import { styles } from './tabs.styles'
import { Device } from '@utils'
import { useStores } from '@models'
import { CardView } from '@components'
import { TinyCarousel } from '../../../../components/tiny-carousel/tiny-carousel'

const windowWidth = Device.screenWidth
const BUTTON_ACTIVE_OPACITY = 0.6

const { multiply, Extrapolate } = Animated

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

export const Tabs: React.FunctionComponent<TabsProps> = ({
  state,
  descriptors,
  navigation,
  position,
  tables,
  setTables,
}) => {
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
              style={styles.ButtonContainer}
            >
              <Animated.Text style={[styles.LabelStyle, { opacity }]}>{getPracticeTabLabel(index)}</Animated.Text>
              <Animated.View
                style={[{ opacity: index === 0 ? 1 : 0, transform: [{ translateX }] }, styles.IndicatorStyle]}
              />
            </TouchableOpacity>
          )
        })}
      </CardView>

      <View style={styles.CarouselContainer}>
        <TinyCarousel
          tournamentBanners = {[
            {
              uri: 'https://mobile.alphabetabox.com/config/assets/tournament-banners/tournament-banner-1.jpg?V=1',
              redirectionType: 'browser',
              name: 'Blockbuster',
              redirectionUrl: 'https://www.pokerbaazi.com/promotions/blockbuster',
              redirectionParams: {
                browserRedirection: 'internal'
              }
            },
            {
              uri: 'https://mobile.alphabetabox.com/config/assets/tournament-banners/tournament-banner-2.jpg?V=1',
              redirectionType: 'tournament-listing',
              redirectionParams: {
                tourneyId: 419618,
                serverId: 1,
                serverUrl: 'qatour1.alphabetabox.com:80',
                name: 'Tournament',
              }
            },
            {
              uri: 'https://mobile.alphabetabox.com/config/assets/tournament-banners/tournament-banner-3.jpg?V=1',
              redirectionType: 'browser',
              name: 'Blockbuster',
              redirectionUrl: 'https://www.pokerbaazi.com/promotions/the-highroller',
              redirectionParams: {
                browserRedirection: 'internal'
              }
            },
            {
              uri: 'https://mobile.alphabetabox.com/config/assets/tournament-banners/tournament-banner-4.jpg?V=1',
              redirectionType: 'game-listing',
              redirectionParams: {
                gameType: 'CASH'
              }
            },
            {
              uri: 'https://mobile.alphabetabox.com/config/assets/tournament-banners/tournament-banner-5.jpg?V=1',
              redirectionType: 'game-listing',
              redirectionParams: {
                gameType: 'FREEROLL',
                subGameType: 'TAB1',
              }
            },
          ]}
        />
      </View>

    </View>
  )
}
