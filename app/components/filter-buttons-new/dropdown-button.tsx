import React, { useCallback, useEffect, useState } from 'react'
import { CheckBox, CustomImage, CustomText, Icon, Tooltip } from '@components'
import { StyleSheet, View, ViewStyle } from 'react-native'
import { makeStyles } from './filter-buttons-new.styles'
import { useTheme } from '@theme'
import { useStores } from '@models'
import cloneDeep from 'lodash/cloneDeep'
import { buyInFilterValues } from '../../screens/home-tourney-filter-modal/home-tourney-filter-modal.presets'
import { TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { observer } from 'mobx-react-lite'

interface FilterData {
  key: string
  title: string
}
interface AnimatedDropdownButtonProps {
  displayTitle: string
  dropDownData: FilterData[]
  index: number
  icon?: any
  iconStyle?: ViewStyle
}

const customProps = {
  dropDownHeight: 140,
  dropDownWidth: 200
}

export const DropdownButton = observer((props: AnimatedDropdownButtonProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { index, displayTitle, dropDownData, icon, iconStyle } = props
  const store = useStores()
  const filter = store.HomeTourneysListStore.filterDetails
  const [form, setForm] = useState<any>(cloneDeep(filter))
  const totalFilters = store.HomeTourneysListStore.filterDetails.buyInCounter
  const buyInFiltered = store.HomeTourneysListStore.filterDetails.isBuyInFilterEnabled
  const [isSelected, setIsSelected] = useState(!!buyInFiltered)

  const getNumSelectedFilters = (options = [], formValue = form) => {
    if (options.length) {
      return options.map(({ key }) => formValue[key]).reduce((prev, c) => (prev as number) + (c ? 1 : 0), 0)
    }
    return 0
  }

  useEffect(() => {
    setForm(cloneDeep(filter))
    if (totalFilters === 0) {
      setIsSelected(false)
    } else {
      setIsSelected(true)
    }
  }, [totalFilters])

  const onPressApplyFilter = useCallback ((value, key) => {
    trackCustomEventFirebase(TRACK_EVENTS.TOURNAMENT_FILTER_APPLIED, store.AuthStore,
      {
        filterName: 'buyIn',
        filterValue: key,
      }
    )
    store.HomeTourneysListStore.filterDetails.applyFilter({ [key]: value })
  }, [])

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
    {dropDownData.map(({ key, title }, index) => {
      const isSelected = form[key]
      return (
        <View key={`key-${index}`} style={styles.DropDownItem}>
          <CheckBox
            checkedIcon={<Icon name={'checkbox-checked'} size={20} color={colors.palette.white} />}
            uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={colors.palette.white} />}
            checked={isSelected}
            containerStyle={styles.CheckBoxContainerStyle}
            title={title}
            onPress={() => onPressApplyFilter(!isSelected, key)}
            textStyle={StyleSheet.flatten(styles.SelectionTitle)}
          />
        </View>
      ) })}
  </View>
  )
  return (
    <Tooltip
      skipAndroidStatusBar={true}
      containerStyle={styles.DropDownContainer}
      backgroundColor={colors.palette.green04}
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
