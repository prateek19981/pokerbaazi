import React, { JSX, useCallback, useEffect, useState } from 'react'
import { ImageStyle, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { cloneDeep } from 'lodash'

import { CustomImage, CustomText, CustomTouchableOpacity, Icon, Tooltip } from '@components'
import { TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { buyInFilterValues } from '../../screens/home-tourney-filter-modal/home-tourney-filter-modal.presets'
import { makeStyles } from './filter-buttons-new.styles'

interface FilterData {
  key: string
  title: string
}
interface AnimatedDropdownButtonProps {
  displayTitle?: string
  dropDownData: FilterData[]
  index: number
  icon?: CustomImageSourceType
  iconStyle?: ImageStyle
  isSng?: boolean
  filterDetails: any
  isGraphQL?: boolean
}

const customProps = {
  dropDownHeight: 130,
  dropDownWidth: 190
}

export const DropdownButton = observer((props: AnimatedDropdownButtonProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { index, displayTitle, dropDownData, icon, iconStyle, filterDetails } = props
  const store = useStores()
  const [form, setForm] = useState<any>(cloneDeep(filterDetails))
  const { buyInLow, buyInMid, buyInHigh } = filterDetails
  const buyInFiltered = filterDetails.isBuyInFilterEnabled
  const [isSelected, setIsSelected] = useState(!!buyInFiltered)

  const getNumSelectedFilters = (options: any[] = [], formValue = form) => {
    if (options.length) {
      return options.map(({ key }) => formValue[key]).reduce((prev, c) => (prev as number) + (c ? 1 : 0), 0)
    }
    return 0
  }

  useEffect(() => {
    setForm(cloneDeep(filterDetails))
    setIsSelected(buyInLow || buyInMid || buyInHigh)
  }, [buyInLow, buyInMid, buyInHigh])

  const onPressApplyFilter = useCallback((value: boolean, key: string) => {
    trackCustomEventFirebase(TRACK_EVENTS.TOURNAMENT_FILTER_APPLIED, store.AuthStore, {
      filterName: 'buyIn',
      filterValue: key
    })
    filterDetails.applyFilter({ [key]: value })
  }, [])

  const renderPopover = (): JSX.Element => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ key, title }, itemIndex: number) => {
        const itemSelected: boolean = form[key]
        return (
          <CustomTouchableOpacity key={`key-${itemIndex}`} style={styles.DropDownItem} onPress={() => onPressApplyFilter(!itemSelected, key)}>
            <Icon name={itemSelected ? 'checkbox-checked' : 'checkbox-unchecked'} size={20} color={colors.palette.white} />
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
        {getNumSelectedFilters(buyInFilterValues, form) > 0
          ? <View style={styles.DropdownNumberOfFilters}>
            <CustomText style={styles.NumberOfFiltersText}>{getNumSelectedFilters(buyInFilterValues)}</CustomText>
          </View>
          : null
        }
        <Icon name={'loss'} size={14} style={[styles.DownArrowIconBuyin, isSelected ? styles.TableButtonTitleSelected : styles.TableButtonTitleNotSelected]} />
      </View>
    </Tooltip>
  )
})
