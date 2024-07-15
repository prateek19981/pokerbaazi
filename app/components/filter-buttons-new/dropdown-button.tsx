import React, { useCallback, useEffect, useState } from 'react'
import { ImageStyle, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import cloneDeep from 'lodash/cloneDeep'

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
  icon?: any
  iconStyle?: ImageStyle
  isSng?: boolean
  filterDetails: any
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
  const totalFilters = filterDetails.buyInCounter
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
    if (totalFilters === 0) {
      setIsSelected(false)
    } else {
      setIsSelected(true)
    }
  }, [totalFilters])

  const onPressApplyFilter = useCallback((value: boolean, key: string) => {
    trackCustomEventFirebase(TRACK_EVENTS.TOURNAMENT_FILTER_APPLIED, store.AuthStore, {
      filterName: 'buyIn',
      filterValue: key
    })
    filterDetails.applyFilter({ [key]: value })
  }, [])

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ key, title }, index) => {
        const isSelected = form[key]
        return (
          <CustomTouchableOpacity key={`key-${index}`} style={styles.DropDownItem} onPress={() => onPressApplyFilter(!isSelected, key)}>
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
          isSelected ? styles.ButtonBorderSelected : styles.ButtonBorderNotSelected,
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
