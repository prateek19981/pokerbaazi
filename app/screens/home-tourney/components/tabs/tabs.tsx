import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import Animated from 'react-native-reanimated'
import { TabsProps } from './tabs.props'
import { styles } from './tabs.styles'
import { Device } from '@utils'

import AllActiveIcon from '../../assets/all-active-icon.svg'
import SatellitesIcon from '../../assets/satellites-icon.svg'
import Special1Icon from '../../assets/nps-icon.svg'
import Special2Icon from '../../assets/ppl-icon.svg'
import { useStores } from '@models'
import { FilterButtons } from '../filter-buttons/filter-buttons'
import { CardView } from '@components'
import { TinyCarousel } from '../../../../components/tiny-carousel/tiny-carousel'

const getIcon = (index) => {
  switch (index) {
    case 0:
      return <AllActiveIcon />
    case 1:
      return <SatellitesIcon />
    case 2:
      return <Special1Icon />
    case 3:
      return <Special2Icon />
    default:
      return <AllActiveIcon />
  }
}

const getTournamentTabLabel = (index) => {
  switch (index) {
    case 0:
      return "All"
    case 1:
      return "Satellites"
    case 2:
      return "APT"
    case 3:
      return "Bankroll Builder"
    default:
      return "All"
  }
}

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
              {getIcon(index)}
              <Animated.Text style={[styles.TextStyle, { opacity }]}>{getTournamentTabLabel(index)}</Animated.Text>
              <Animated.View
                style={[{ opacity: index === 0 ? 1 : 0, transform: [{ translateX }] }, styles.IndicatorStyle]}
              />
            </TouchableOpacity>
          )
        })}
      </CardView>
      <FilterButtons
        filterOfTourney={store.HomeTourneysList.filterDetails}
        filterDetails={store.HomeCashGamesGroups.filterDetails}
      />
      <TinyCarousel
        tournamentBanners = {[
          {
            imageUri: 'https://mobile.alphabetabox.com/config/assets/tournament-banners/tournament-banner-1.jpg?V=1',
            redirectionType: 'WEBLINK',
            redirectionParams: {
              redirectionUrl: 'https://www.pokerbaazi.com/promotions/blockbuster',
              browserHeaderName: 'Blockbuster',
              browserRedirection: 'internal'
            }
          },
          {
            imageUri: 'https://mobile.alphabetabox.com/config/assets/tournament-banners/tournament-banner-2.jpg?V=1',
            redirectionType: 'TOURNAMENT',
            redirectionParams: {
              tournamentId: 419618,
              tournamentServerId: 1,
              tournamentServerUrl: 'qatour1.alphabetabox.com:80',
              tournamentName: 'Tournament',
            }
          },
          {
            imageUri: 'https://mobile.alphabetabox.com/config/assets/tournament-banners/tournament-banner-3.jpg?V=1',
            redirectionType: 'WEBLINK',
            redirectionParams: {
              browserHeaderName: 'Blockbuster',
              redirectionUrl: 'https://www.pokerbaazi.com/promotions/the-highroller',
              browserRedirection: 'internal'
            }
          },
          {
            imageUri: 'https://mobile.alphabetabox.com/config/assets/tournament-banners/tournament-banner-4.jpg?V=1',
            redirectionType: 'GAMELISTING',
            redirectionParams: {
              gameType: 'CASH'
            }
          },
          {
            imageUri: 'https://mobile.alphabetabox.com/config/assets/tournament-banners/tournament-banner-5.jpg?V=1',
            redirectionType: 'GAMELISTING',
            redirectionParams: {
              gameType: 'FREEROLL',
              subGameType: 'TAB1',
            }
          },
        ]}
      />
    </View>
  )
}
