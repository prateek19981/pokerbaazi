import React, { useCallback, useEffect, useState } from 'react'
import { CustomImage, CustomText, CustomTouchableOpacity, Icon, Tooltip } from '@components'
import { View, ViewStyle } from 'react-native'
import { makeStyles } from './filter-buttons-new.styles'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { buyInFilterValues } from '../filter-modal/home-tourney-filter-modal.presets'
import { TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { ListTournamentsRequestParams } from '../../constants'
import { useEvent } from 'react-native-reanimated'

interface FilterData {
  key: string
  title: string
  label: string
}
interface AnimatedDropdownButtonProps {
  displayTitle: string
  dropDownData: FilterData[]
  index: number
  icon?: any
  iconStyle?: ViewStyle
  isSng?: boolean
  filterDetails: any
  tourneyFilters: ListTournamentsRequestParams
  applyFilter?: (filterKey: string, value: boolean, label: string, filterType: string) => void
}

const customProps = {
  dropDownHeight: 130,
  dropDownWidth: 190
}

export const DropdownButton = (props: AnimatedDropdownButtonProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { index, displayTitle, dropDownData, icon, iconStyle, filterDetails, tourneyFilters, applyFilter } = props
  const store = useStores()
  const totalFilters = filterDetails.buyInCounter
  const buyInFiltered = filterDetails.buyInLow || filterDetails.buyInMid || filterDetails.buyInHigh
  const [isSelected, setIsSelected] = useState(!!buyInFiltered)

  const getNumSelectedFilters = (options = [], formValue = filterDetails) => {
    if (options.length) {
      return options.map(({ key }) => formValue[key]).reduce((prev, c) => (prev as number) + (c ? 1 : 0), 0)
    }
    return 0
  }

  useEffect(() => {
    if (totalFilters === 0) {
      setIsSelected(false)
    } else {
      setIsSelected(true)
    }
  }, [filterDetails])

  const onPressApplyFilter = useCallback((value, key, label) => {
    trackCustomEventFirebase(TRACK_EVENTS.TOURNAMENT_FILTER_APPLIED, store.AuthStore,
      {
        filterName: 'buyIn',
        filterValue: key
      }
    )
    applyFilter(key, value, label, 'BuyIn')
  }, [])

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ key, title, label }, index) => {
        const isSelected = filterDetails[key]
        return (
          <CustomTouchableOpacity key={`key-${index}`} style={styles.DropDownItem} onPress={() => onPressApplyFilter(!isSelected, key, label)}>
            <Icon name={isSelected ? 'checkbox-checked' : 'checkbox-unchecked'} size={20} color={colors.palette.white} />
            <CustomText style={styles.SelectionTitle}>{title}</CustomText>
          </CustomTouchableOpacity>
        ) })}
    </View>
  )

  return (
    <Tooltip
      skipAndroidStatusBar={true}
      containerStyle={styles.DropDownContainer}
      backgroundColor={colors.tooltipColor}
      overlayColor={colors.palette.transparent}
      popover={renderPopover()}
      closeOnlyOnBackdropPress={true}
      height={customProps.dropDownHeight}
      width={customProps.dropDownWidth}
    >
      <View
        key={'button-' + index}
        style={[
          styles.ButtonBorder,
          styles.ButtonBorderNormal,
          isSelected ? styles.ButtonBorderSelected : styles.ButtonBorderNotSelected
        ]}>
        {icon ? <CustomImage source={icon} style={[styles.FilterIconStyle, iconStyle]} /> : null}
        <CustomText style={[styles.TableButtonTitle, isSelected ? styles.TableButtonTitleSelected : styles.TableButtonTitleNotSelected]}>{displayTitle}</CustomText>
        {getNumSelectedFilters(buyInFilterValues, filterDetails) > 0
          ? <View style={styles.DropdownNumberOfFilters}>
            <CustomText style={styles.NumberOfFiltersText}>{getNumSelectedFilters(buyInFilterValues)}</CustomText>
          </View>
          : null
        }
        <Icon name={'loss'} size={14} style={[styles.DownArrowIconBuyin, isSelected ? styles.TableButtonTitleSelected : styles.TableButtonTitleNotSelected]} />
      </View>
    </Tooltip>
  )
}
