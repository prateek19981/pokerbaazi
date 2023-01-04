import React, { useRef } from "react"
import { Animated, View } from 'react-native'

import { CardView, CustomAnimatedText, CustomImage, CustomTouchableOpacity, FilterButtonsNew } from '@components'
import { debounce, Device, images, TRACK_EVENTS } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { makeStyles } from './tabs.styles'
import { TOURNEY_FILTERS } from '@constants'
import { FilterSearchInput } from '../../../../components/filter-buttons-new/filter-search-input'

const windowWidth = Device.screenWidth

export interface TabsProps {
  state?: any
  descriptors?: any
  navigation?: any
  position?: any
  tables?: any
  setTables?: any
  onViewAllFiltersPress: () => void
}

const SEARCH_FILTER_KEY = 'searchText'

export const Tabs: React.FunctionComponent<TabsProps> = (props) => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { state, descriptors, navigation, position, onViewAllFiltersPress } = props

  const TAB_WITH = windowWidth / state.routes.length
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

  const onSearchFilter = debounce((searchQuery) => {
    store.HomeTourneysListStore.filterDetails.applyFilter({ [SEARCH_FILTER_KEY]: searchQuery })
  })

  const onClearSearchFilter = useRef(() => {
    store.HomeTourneysListStore.filterDetails.applyFilter({ [SEARCH_FILTER_KEY]: '' })
  }).current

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
            outputRange: inputRange.map(i => (i === index ? 1 : 0.6)),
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
            <CustomTouchableOpacity
              key={`tab-${index}`}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              style={styles.ButtonContainer}
            >
              {getTournamentTabIcon(index)}
              <CustomAnimatedText style={[styles.TextStyle, { opacity }]}>{getTournamentTabLabel(index)}</CustomAnimatedText>
              <Animated.View style={[{ transform: [{ translateX }] }, styles.IndicatorStyle, index && styles.IndicatorStyleHidden]} />
            </CustomTouchableOpacity>
          )
        })}
      </CardView>
      <FilterButtonsNew
        filterDetails={store.HomeTourneysListStore.filterDetails}
        onViewAllFiltersPress={onViewAllFiltersPress}
        filters={TOURNEY_FILTERS}
        eventName={TRACK_EVENTS.TOURNAMENT_FILTER_APPLIED}
      />
      <FilterSearchInput onSearchFilter={onSearchFilter} onClearSearchFilter={onClearSearchFilter} />
    </View>
  )
}
