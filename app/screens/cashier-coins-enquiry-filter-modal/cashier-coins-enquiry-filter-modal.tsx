import React, { useEffect, useRef, useState } from 'react'
import { Animated, Easing, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomAnimatedText, CustomButton, CustomText, CustomTouchableOpacity, IconHeader, ScreenHeader, SwipeModal } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { BlindsFilter, DateFilter, GameFormatFilter, GameTypeFilter } from './filters'

import { makeStyles, MENU_ITEM_HEIGHT } from './cashier-coins-enquiry-filter-modal.styles'

export enum FILTERS {
  BLINDS = 'blinds',
  GAME_TYPE = 'gameType',
  GAME_FORMAT = 'gameFormat',
  DATE = 'date'
}

export const FilterList = ({ filters = {}, selectedFilter = '', setSelectedFilter }) => {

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
            <CustomAnimatedText
              style={[
                styles.FilterTitle,
                {
                  color: isCurrentSection ? (colors.inverseBlackWhiteColor) : (isDark ? colors.palette.greyA2 : colors.palette.grey70),
                },
              ]}
            >
              {filters[filterKey].title}
            </CustomAnimatedText>
            {numSelectedFilters ? <CustomText style={styles.SelectedFilterValue}>{numSelectedFilters ? `${numSelectedFilters} Selected` : ''}</CustomText> : null}
          </CustomTouchableOpacity>
        )
      })}
    </Animated.View>
  )
}

interface CashierCoinsEnquiryFilterModalProps {
  isVisible: boolean
  onModalClose: () => void
}

const CashierCoinsEnquiryFilterModalComponent = observer((props:CashierCoinsEnquiryFilterModalProps) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isVisible, onModalClose } = props

  const store = useStores()
  const { isLoadingCoinsEnquiry, filtersCount, filtersUpdated } = store.UserStore

  const [activeFilter, setActiveFilter] = useState<FILTERS | string>(FILTERS.GAME_TYPE)

  const filterMapping = {
    [FILTERS.GAME_TYPE]: {
      title: 'Game Type',
      component: <GameTypeFilter />,
      selected: filtersCount[FILTERS.GAME_TYPE]
    },
    [FILTERS.BLINDS]: {
      title: 'Blinds',
      component: <BlindsFilter />,
      selected: filtersCount[FILTERS.BLINDS]
    },
    [FILTERS.GAME_FORMAT]: {
      title: 'Game Format',
      component: <GameFormatFilter />,
      selected: filtersCount[FILTERS.GAME_FORMAT]
    },
    [FILTERS.DATE]: {
      title: 'Date',
      component: <DateFilter />,
      selected: filtersCount[FILTERS.DATE]
    }
  }

  const onApplyFiltersPress = useRef(async () => {
    await store.UserStore.fetchUserCoins()
    onModalClose?.()
  }).current

  useEffect(() => {
    if (!store.UserStore.coinEnquiryBBList.length) {
      store.UserStore.fetchCoinsEnquiryFiltersList()
    }

    return () => {
      store.UserStore.resetFilters()
    }
  }, [isVisible])

  const getRightComponent = () => (
    <CustomTouchableOpacity onPress={store.UserStore.clearFilters}>
      <CustomText style={styles.ClearAllButton}>Clear All</CustomText>
    </CustomTouchableOpacity>
  )

  const getLeftComponent = () => (
    <IconHeader
      onPress={onModalClose}
      icon={'header-cross'}
      size={34}
      color={colors.palette.white}
      style={styles.IconBack}
    />
  )

  return (
    <SwipeModal
      tag={'CashierCoinsEnquiryFilterModalComponent'}
      isVisible={isVisible}
      onBackdropPress={onModalClose}
      onModalHide={onModalClose}
      showHeader={false}
      containerStyle={styles.Container}
    >
      <View style={styles.ContentContainer}>
        <ScreenHeader
          title={'Filters'}
          rightComponent={getRightComponent()}
          leftComponent={getLeftComponent()}
          containerStyle={styles.HeaderContainer}
        />
          <View style={styles.FilterCategory}>
            <View style={styles.FilterListContainer}>
              <FilterList filters={filterMapping} selectedFilter={activeFilter} setSelectedFilter={setActiveFilter} />
            </View>
            <View style={styles.FilterContainer}>
              {filterMapping[activeFilter].component}
            </View>
          </View>
          <View style={styles.FooterContainer}>
            <CustomButton
              title={'APPLY'}
              type={'solid'}
              disabled={!filtersUpdated}
              isLoading={isLoadingCoinsEnquiry}
              onPress={onApplyFiltersPress}
              containerStyle={styles.ApplyButtonContainer}
              disabledContainerStyle={styles.DisabledApplyButtonContainer}
              titleStyle={styles.ApplyButtonText}
              disabledTitleStyle={styles.DisabledApplyButtonText}
              loaderColor={colors.palette.white}
            />
          </View>
      </View>
    </SwipeModal>
  )
})

export const CashierCoinsEnquiryFilterModal = React.memo(CashierCoinsEnquiryFilterModalComponent)
