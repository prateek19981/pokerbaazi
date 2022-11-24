import React, { FunctionComponent, useEffect, useRef } from 'react'
import { ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { FilterButton } from './filter-button'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { trackCustomEventFirebase } from '@utils'
import { LOBBY_TYPE } from '@constants'
import { makeStyles } from './filter-buttons-new.styles'
import { useNavigation } from '@react-navigation/native'

export interface FilterButtonsProps {
  filters: any
  filterDetails: any
  onPress?: () => void | null
  onViewAllFiltersPress: () => void | null
  eventName?: string
}

export const FilterButtonsNew: FunctionComponent<FilterButtonsProps> = observer((props) => {
  const { filterDetails, onPress, onViewAllFiltersPress, filters, eventName } = props

  const totalFilterCount = filterDetails.numberOfFilters

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const navigation = useNavigation()

  const mainButtonRef = useRef(null)
  const childButtonsRef = useRef<Array<any>>([]).current

  filters.forEach((filter, index) => {
    if (filter.key === 'flash') {
      filters[index].enabled = store.AppStaticConfigStore.zoomGameConfig.zoomGameEnabled
    }
    if (filter.key === 'vip') {
      filters[index].enabled = store.AppStaticConfigStore.cashGameConfig.tagsEnabled
    }
  })

  const getFilterPrams = (filter) => ({
    title: filter.title,
    key: filter.key,
    value: !!filterDetails[filter.key]
  })

  const filterValues = filters.map(getFilterPrams)

  useEffect(() => {
    mainButtonRef?.current?.toggleFilter(totalFilterCount ? 1 : 0, true)
  }, [totalFilterCount])

  useEffect(() => {
    filterValues.forEach((el, index) => {
      childButtonsRef[index]?.toggleFilter(el.value ? 1 : 0, true)
    })
  }, [filterValues, filterDetails])

  useEffect(() => {
    if (!store.AppStaticConfigStore.zoomGameConfig.zoomGameEnabled) {
      filterDetails.applyFilter({ flash: false })
    }
  }, [store.AppStaticConfigStore.zoomGameConfig.zoomGameEnabled])

  useEffect(() => {
    if (!store.AppStaticConfigStore.cashGameConfig.tagsEnabled) {
      filterDetails.applyFilter({ vip: false })
    }
  }, [store.AppStaticConfigStore.cashGameConfig.tagsEnabled])

  const onPressButtonFilter = async (index) => {
    const { key, value } = filterValues[index]

    if (key === 'categoryMyTourneys') {
      navigation.navigate('HomeTourneyRegistered', { lobbyType: LOBBY_TYPE.TOURNEY, uri: '' })
      return
    }

    if (key === 'flash' && onPress) {
      onPress()
      return
    }
    const gameTexas = filterValues[0]
    const gamePlo = filterValues[1]

    const newValue = !value

    if (eventName) {
      trackCustomEventFirebase(eventName, store.AuthStore, { filterName: key, filterValue: !value })
    }

    if (key === 'gameTypePlo' && gameTexas.value) {
      filterDetails.applyFilter({ gameTypeTexas: false, [key]: newValue })
    } else if (key === 'gameTypeTexas' && gamePlo.value) {
      filterDetails.applyFilter({ gameTypePlo: false, [key]: newValue })
    } else {
      filterDetails.applyFilter({ [key]: newValue })
    }

    childButtonsRef[index]?.toggleFilter(newValue ? 1 : 0, true)
    if (totalFilterCount === 0 && newValue) {
      mainButtonRef?.current?.toggleFilter(1, true)
    } else if (totalFilterCount === 1 && !newValue) {
      mainButtonRef?.current?.toggleFilter(0, true)
    }
  }

  return (
    <View style={styles.Container}>
      <FilterButton
        ref={mainButtonRef}
        key={'button-Filter'}
        title="Filter"
        index={-1}
        onPress={onViewAllFiltersPress}
        totalFilterCount={totalFilterCount}
        iconPosition={'left'}
      />
      <ScrollView showsHorizontalScrollIndicator={false} horizontal={true}>
        {filters.map((filter, index) => {
          if (filter.enabled) {
            return (
              <FilterButton
                ref={(ref) => { childButtonsRef[index] = ref }}
                key={'button-' + index}
                title={filter.title}
                index={index}
                onPress={onPressButtonFilter}
                totalFilterCount={totalFilterCount}
                iconPosition={'right'}
              />
            )
          }
          return null
        })}
      </ScrollView>
    </View>
  )
})
