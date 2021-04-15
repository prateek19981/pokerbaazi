import React from 'react'
import { Animated, Text, TouchableOpacity, View } from 'react-native'
import { TabsProps } from './tabs.props'
import { styles } from './tabs.styles'
import { Device, images } from '@utils'
import { useStores } from '@models'
import { FilterButtons } from '../filter-buttons/filter-buttons'
import { CardView, CustomImage } from '@components'
import { TinyCarousel } from '../../../../components/tiny-carousel/tiny-carousel'
import { Sentry } from '@services'

const windowWidth = Device.screenWidth
const BUTTON_ACTIVE_OPACITY = 0.6

export const Tabs: React.FunctionComponent<TabsProps> = (props) => {
  const {
    state,
    descriptors,
    navigation,
    position,
    tables,
    setTables,
  } = props
  const TAB_WITH = windowWidth / state.routes.length
  const store = useStores()
  const tournamentBanners = store?.AppConfigStore?.banners?.tournamentList
  const tournamentTabsData = store?.AppConfigStore?.tournamentTabs

  const getTournamentTabLabel = (index) => {
    try {
      switch (index) {
        case 0:
          return tournamentTabsData?.tab1?.name ? tournamentTabsData?.tab1?.name : "All"
        case 1:
          return tournamentTabsData?.tab2?.name ? tournamentTabsData?.tab2?.name : "Satellites"
        case 2:
          return tournamentTabsData?.tab3?.name ? tournamentTabsData?.tab3?.name : "Specials"
        case 3:
          return tournamentTabsData?.tab4?.name ? tournamentTabsData?.tab4?.name : "Events"
        default:
          return ""
      }
    } catch (error) {
      Sentry.log(JSON.stringify({ error }))
      return ""
    }
  }

  const getTournamentTabIcon = (index) => {
    try {
      switch (index) {
        case 0:
          return (
            <View style={styles.TabView}>
              <CustomImage style={styles.TabImage} source={
                tournamentTabsData?.tab1?.imageUri
                  ? { uri: tournamentTabsData?.tab1?.imageUri }
                  : images['image_all_active_icon']
              } />
            </View>
          )
        case 1:
          return (
            <View style={styles.TabView}>
              <CustomImage style={styles.TabImage} source={
                tournamentTabsData?.tab2?.imageUri
                  ? { uri: tournamentTabsData?.tab2?.imageUri }
                  : images['image_satellites_icon']
              } />
            </View>
          )
        case 2:
          return (
            <View style={styles.TabView}>
              <CustomImage style={styles.TabImage} source={
                tournamentTabsData?.tab3?.imageUri
                  ? { uri: tournamentTabsData?.tab3?.imageUri }
                  : images['image_nps_icon']
              } />
            </View>
          )
        case 3:
          return (
            <View style={styles.TabView}>
              <CustomImage style={styles.TabImage} source={
                tournamentTabsData?.tab4?.imageUri
                  ? { uri: tournamentTabsData?.tab4?.imageUri }
                  : images['image_ppl_icon']
              } />
            </View>
          )
        default:
          return (
            <View style={styles.TabView}>
              <CustomImage style={styles.TabImage} source={ images['image_all_active_icon'] } />
            </View>
          )
      }
    } catch (e) {
      return (
        <View style={styles.TabView}>
          <CustomImage style={styles.TabImage} source={{ uri: "" }} />
        </View>
      )
    }
  }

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
          const opacity = position.interpolate({
            inputRange,
            outputRange: inputRange.map(i => (i === index ? 1 : 0.5)),
          })

          const getTranslateX = (position, routes, TAB_WITH) => {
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
              {getTournamentTabIcon(index)}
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
      {tournamentBanners && <TinyCarousel tournamentBanners={tournamentBanners} />}
    </View>
  )
}
