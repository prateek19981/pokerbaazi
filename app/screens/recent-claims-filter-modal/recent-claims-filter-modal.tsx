import React, { useEffect, useRef, useState } from 'react'
import { Animated, Easing, Text, TouchableWithoutFeedback, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomButton, CustomSafeAreaView, CustomTouchableOpacity, ScreenHeader } from '@components'
import { Device } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { DateFilter, RewardTypeFilter } from './filters'

import { makeStyles } from './recent-claims-enquiry-filter-modal.styles'
import { useNavigation } from '@react-navigation/native'
import { MENU_ITEM_HEIGHT } from '../home-cash-games-filter-modal/home-cash-games-filter-modal.styles'

export enum CLAIM_FILTERS {
  PRIZE_TYPE = 'type',
  DATE = 'date'
}

export const ClaimsFilterList = ({ filters = {}, selectedFilter = '', setSelectedFilter }) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const animCurrentSection = useRef(new Animated.Value(0)).current

  return (
    <Animated.View style={styles.FilterOptions}>
      <Animated.View
        style={[
          styles.FilterCategoryIndicator,
          {
            transform: [
              {
                translateY: animCurrentSection.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, MENU_ITEM_HEIGHT],
                }),
              },
            ],
          },
        ]}
      />
      {Object.keys(filters).map((filterKey, index) => {
        const isCurrentSection = filterKey === selectedFilter
        const numSelectedFilters = filters[filterKey].selected

        return (
          <CustomTouchableOpacity
            key={filterKey}
            onPress={() => {
              setSelectedFilter(filterKey)

              Animated.timing(animCurrentSection, {
                toValue: index,
                duration: 200,
                easing: Easing.inOut(Easing.circle),
                useNativeDriver: true,
              }).start()
            }}
            activeOpacity={1}
            style={styles.Filter}
          >
            <Animated.Text
              style={[
                styles.FilterTitle,
                {
                  color: isCurrentSection ? (colors.inverseBlackWhiteColor) : (isDark ? colors.palette.greyA2 : colors.palette.grey70),
                },
              ]}
            >
              {filters[filterKey].title}
            </Animated.Text>
            <Animated.Text style={styles.SelectedFilterValue}>
              {numSelectedFilters ? `${numSelectedFilters} Selected` : ''}
            </Animated.Text>
          </CustomTouchableOpacity>
        )
      })}
    </Animated.View>
  )
}

const RecentClaimsFilterModalComponent = observer(() => {
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { isLoadingRecentClaims } = store.UserStore

  const [activeFilter, setActiveFilter] = useState<CLAIM_FILTERS | string>(CLAIM_FILTERS.PRIZE_TYPE)

  const filterMapping = {
    [CLAIM_FILTERS.PRIZE_TYPE]: {
      title: 'Reward Type',
      component: <RewardTypeFilter />,
    },
    [CLAIM_FILTERS.DATE]: {
      title: 'Date',
      component: <DateFilter />,
    }
  }

  const onHideFilterModal = useRef(() => {
    navigation.goBack()
  }).current

  const onApplyFiltersPress = useRef(async () => {
    await store.UserStore.fetchRecentClaims()
    onHideFilterModal()
  }).current

  useEffect(() => {

    return () => {
      store.UserStore.clearClaimsFilters()
    }
  }, [])

  const getRightComponent = () => (
    <CustomTouchableOpacity onPress={store.UserStore.clearClaimsFilters}>
      <Text style={styles.ClearAllButton}>Clear All</Text>
    </CustomTouchableOpacity>
  )

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <TouchableWithoutFeedback onPress={onHideFilterModal}>
        <View style={styles.Flex} />
      </TouchableWithoutFeedback>

      <View style={styles.CloseButtonContainer}>
        <View style={styles.CloseHandleContainer} />
      </View>
      <View style={styles.ContentContainer}>
        <ScreenHeader
          title={'Filters'}
          rightComponent={getRightComponent()}
          containerStyle={styles.HeaderContainer}
          isModal={true}
        />
          <View style={styles.FilterCategory}>
            <View style={styles.FilterListContainer}>
              <ClaimsFilterList filters={filterMapping} selectedFilter={activeFilter} setSelectedFilter={setActiveFilter} />
            </View>
            <View style={styles.FilterContainer}>
              {filterMapping[activeFilter].component}
            </View>
          </View>
          <View style={styles.FooterContainer}>
            <CustomButton
              title={'APPLY'}
              type={'solid'}
              isLoading={isLoadingRecentClaims}
              onPress={onApplyFiltersPress}
              style={styles.ApplyButtonContainer}
              titleStyle = {styles.ApplyButtonText}
            />
          </View>
      </View>
    </CustomSafeAreaView>
  )
})

export const RecentClaimsFilterModal = React.memo(RecentClaimsFilterModalComponent)
