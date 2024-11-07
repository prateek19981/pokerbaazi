import React, { FunctionComponent, useCallback, useMemo, useRef } from 'react'
import { ImageStyle, ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'

import { useTheme } from '@theme'
import { useStores } from '@models'
import { AppHaptics, trackCustomEventFirebase } from '@utils'
import { buyInDropDownFilters, LOBBY_TYPE } from '@constants'

import { FilterButton } from './filter-button.nonanimated'
import { DropdownButton } from './dropdown-button'
import { IFilterButtonRef } from './filter-button.props.ts'

import { makeStyles } from './filter-buttons-new.styles'
import { CustomView } from '@components'

interface FilterType {
  key: string
  enabled?: boolean
  order: number
  title?: string
  icon?: CustomImageSourceType
  iconStyle?: ImageStyle
  label?: string
}

export interface FilterButtonsProps {
  filters: FilterType[]
  filterDetails: any
  onViewAllFiltersPress?: () => void | null
  eventName?: string
  mainFilterTitle?: string
  showViewAll?: boolean
  lobbyType?: LOBBY_TYPE
}

export const FilterButtonsNew: FunctionComponent<FilterButtonsProps> = observer((props) => {
  const { filterDetails, showViewAll = true, onViewAllFiltersPress, filters, eventName, mainFilterTitle = 'Filter', lobbyType = LOBBY_TYPE.TOURNEY } = props

  const totalFilterCount = filterDetails.numberOfFilters

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const navigation = useNavigation()
  const isFocused = useIsFocused()

  const mainButtonRef = useRef<IFilterButtonRef>(null)
  const childButtonsRef = useRef<{[key: string]: IFilterButtonRef | null}>({}).current

  const filterValues = useMemo(() => filters
    .map((filter: FilterType) => ({ ...filter, value: !!filterDetails[filter.key] }))
    .sort((a: FilterType, b: FilterType) => {
      if (filterDetails[a.key] && !filterDetails[b.key]) {
        return -1
      }
      if (filterDetails[b.key] && !filterDetails[a.key]) {
        return 1
      }
      return a.order - b.order
    }), [isFocused])

  const filterOrder = useMemo(() => filterValues.map((filter) => filter.order).join(''), [filterValues])

  useFocusEffect(useCallback(() => {
    filterValues.forEach((el) => childButtonsRef[el.key]?.toggleFilter(filterDetails[el.key] ? 1 : 0))
    mainButtonRef?.current?.toggleFilter(totalFilterCount ? 1 : 0)
  }, [totalFilterCount]))

  const onPressButtonFilter = async (filterKey: string, value: boolean): Promise<void> => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)

    if (filterKey === 'categoryMyTourneys') {
      navigation.navigate('HomeTourneyRegistered', { lobbyType })
      return
    }

    if (filterKey === 'categoryFinished') {
      navigation.navigate('HomeTourneyFinished', { lobbyType })
      return
    }

    const newValue = !value

    if (eventName) {
      trackCustomEventFirebase(eventName, store.AuthStore, { filterName: filterKey, filterValue: !value })
    }
    await childButtonsRef[filterKey]?.toggleFilter(newValue ? 1 : 0)
    filterDetails.applyFilter({ [filterKey]: newValue })
  }

  const FilterButtons = useMemo(() => (
    <ScrollView showsHorizontalScrollIndicator={false} overScrollMode={'always'} horizontal={true}>
      <CustomView style={styles.FiltersContainer}>
        {filterValues.map((filter, index) => {
          if (filter.key === 'buyIn')
            return (
              <DropdownButton
                key={'button-' + index}
                index={index}
                displayTitle={filter.title}
                dropDownData={buyInDropDownFilters}
                icon={filter.icon}
                iconStyle={filter.iconStyle}
                filterDetails={filterDetails}
              />
            )
          if (filter.enabled) {
            return (
              <FilterButton
                ref={(ref) => { childButtonsRef[filter.key] = ref }}
                key={filter.key}
                filterKey={filter.key}
                title={filter.title}
                onPress={onPressButtonFilter}
                iconPosition={'right'}
                icon={filter.icon}
                iconStyle={filter.iconStyle}
                label={filter.label}
              />
            )
          }
          return null
        })}
      </CustomView>
    </ScrollView>
  ), [filterValues, filters, filterOrder, isFocused])

  return (
    <View testID='games-lobby-filter' style={[styles.Container, !showViewAll && styles.ContainerNoViewAll]}>
      {showViewAll
        ? <FilterButton
          ref={mainButtonRef}
          key={'button-filter'}
          title={mainFilterTitle}
          filterKey={'view-all'}
          onPress={onViewAllFiltersPress}
          totalFilterCount={totalFilterCount}
          iconPosition={'left'}
        />
        : null
      }
      {FilterButtons}
    </View>
  )
})
