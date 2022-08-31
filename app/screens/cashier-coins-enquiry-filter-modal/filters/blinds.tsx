import React, { useCallback, useMemo, useRef, useState } from 'react'
import { View, Text } from 'react-native'
import { observer } from 'mobx-react-lite'
import DropDownPicker from 'react-native-dropdown-picker'

import { CustomTouchableOpacity } from '@components'
import { convertNumberToCommasKLC } from "@utils"
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './filters.styles'

const BlindsFilterComponent = observer(() => {

  const store = useStores()
  const { coinEnquiryBBList, coinEnquiryFiltersEdited } = store.UserStore

  const { blindsTo, blindsFrom } = coinEnquiryFiltersEdited

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [activeFilter, setActiveFilter] = useState('')

  const isFromActive = activeFilter === 'blindsFrom'
  const isToActive = activeFilter === 'blindsTo'

  const closeFilter = useRef(() => setActiveFilter('')).current

  const onBlindSelected = useCallback((key, value) => {
    store.UserStore.updateFilters({ [key]: value })
  }, [coinEnquiryBBList])

  const fromBlindsItems = useMemo(() => {
    const items = []
    coinEnquiryBBList.forEach(blind => {
      if (!blindsTo || Number(blind) <= Number(blindsTo)) items.push({ value: blind, label: convertNumberToCommasKLC(blind) })
    })
    return items

  }, [coinEnquiryBBList, blindsTo])

  const toBlindsItems = useMemo(() => {
    const items = []
    coinEnquiryBBList.forEach(blind => {
      if (!blindsFrom || Number(blind) >= Number(blindsFrom)) items.push({ value: blind, label: convertNumberToCommasKLC(blind) })
    })
    return items

  }, [coinEnquiryBBList, blindsFrom])

  const RenderPicker = ({ open, items, value, setOpen, setValue }) => (
    <DropDownPicker
      open={open}
      value={value}
      items={items}
      setOpen={setOpen}
      setValue={setValue}
      showTickIcon={true}
      closeOnBackPressed={true}
      onClose={closeFilter}
      closeAfterSelecting={true}
      placeholderStyle={styles.LabelText}
      dropDownContainerStyle={styles.DropDownContentContainer}
      style={styles.DropDownContainer}
      listItemContainerStyle={styles.ListItemContainer}
      labelStyle={styles.LabelText}
      listItemLabelStyle={styles.LabelText}
      ArrowUpIconComponent={() => <Icon name={'table-arrow-up'} color={colors.inverseBlackWhiteColor}/>}
      ArrowDownIconComponent={() => <Icon name={'table-arrow-down'} color={colors.inverseBlackWhiteColor}/>}
    />
  )

  return (
    <CustomTouchableOpacity activeOpacity={1} onPress={closeFilter} style={styles.BlindContainer}>
      {
        fromBlindsItems?.length
          ? (
            <View>
              <Text style={styles.BlindFromText}>From</Text>
              <View style={styles.FromPickerContainer}>
                <RenderPicker
                  open={isFromActive}
                  value={blindsFrom}
                  items={fromBlindsItems}
                  setOpen={() => setActiveFilter('blindsFrom')}
                  setValue={(value) => onBlindSelected('blindsFrom', value())}
                />
            </View>
          </View>
            ) : null
      }
      {
        toBlindsItems.length ? (
          <View style={[styles.BlindToContainer, isFromActive ? styles.BlindToInactive : {}]}>
            <Text style={styles.BlindFromText}>To</Text>
            <View style={styles.FromPickerContainer}>
              <RenderPicker
                open={isToActive}
                value={blindsTo}
                items={toBlindsItems}
                setOpen={() => setActiveFilter('blindsTo')}
                setValue={(value) => onBlindSelected('blindsTo', value())}
              />
            </View>
          </View>
        ) : null
      }
    </CustomTouchableOpacity>
  )
})

export const BlindsFilter = React.memo(BlindsFilterComponent)
