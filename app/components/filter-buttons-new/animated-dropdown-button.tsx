import React, { useEffect, useState } from 'react'
import { CheckBox, CustomReanimatedText, CustomText, Tooltip } from '@components'
import { View, StyleSheet } from 'react-native'
import { makeStyles } from './filter-buttons-new.styles'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'
import cloneDeep from 'lodash/cloneDeep'
import { buyInFilterValues } from '../../screens/home-tourney-filter-modal/home-tourney-filter-modal.presets'
import Animated, { interpolateColor, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { Device, trackCustomEventFirebase, TRACK_EVENTS } from '@utils'
import { animateTiming } from '../../screens/poker-tables/poker-table-view-new/blocks'

const ReAnimatedIcon = Animated.createAnimatedComponent(Icon)
interface FilterData {
  key: string
  title: string
}
interface AnimatedDropdownButtonProps {
    displayTitle: string
    dropDownData: FilterData[]
    index: number
}
const deviceWidth = Device.screenWidth

const customProps = {
  dropDownHeight: 130,
  dropDownWidth: deviceWidth * 0.3
}

const ANIMATION_DURATION = 350

export const AnimatedDropdownButton: React.FunctionComponent<AnimatedDropdownButtonProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { index, displayTitle, dropDownData } = props
  const store = useStores()
  const filter = store.HomeTourneysListStore.filterDetails
  const [form, setForm] = useState<any>(cloneDeep(filter))
  const totalFilters = store.HomeTourneysListStore.filterDetails.numberOfFilters
  const buyInFiltered = store.HomeTourneysListStore.filterDetails.isBuyInFilterEnabled
  const animatedValue = useSharedValue(buyInFiltered ? 1 : 0)

  const getNumSelectedFilters = (options = [], formValue = form) => {
    if (options.length) {
      return options.map(({ key }) => formValue[key]).reduce((prev, c) => (prev as number) + (c ? 1 : 0), 0)
    }
    return 0
  }

  useEffect(() => {
    store.HomeTourneysListStore.filterDetails.applyFilter(form)
  }, [form])

  useEffect(() => {
    if (totalFilters === 0) {
      store.HomeTourneysListStore.filterDetails.resetFilter()
    }
  }, [totalFilters])

  const updateValue = (value, key) => {
    setForm(prevForm => {
      if (getNumSelectedFilters(buyInFilterValues, { ...prevForm, [key]: value }) > 0) {
        animateTiming(animatedValue, 1, { duration: ANIMATION_DURATION })
        trackCustomEventFirebase(TRACK_EVENTS.TOURNAMENT_FILTER_APPLIED, store.AuthStore,
          {
            filterName: 'buyIn',
            filterValue: key,
          }
        )
      } else {
        animateTiming(animatedValue, 0, { duration: ANIMATION_DURATION })
      }
      return { ...prevForm, [key]: value }
    })
  }

  const titleColorStyle = useAnimatedStyle(() => {
    const color = interpolateColor(animatedValue.value, [0, 1], [colors.filterInactiveTextColor, colors.filterActiveTextColor])
    return { color }
  })

  const borderColorStyle = useAnimatedStyle(() => {
    const borderColor = interpolateColor(animatedValue.value, [0, 1], [colors.filterInactiveBorderColor, colors.filterActiveBorderColor])
    return { borderColor }
  })

  const widthStyle = useAnimatedStyle(() => {
    const width = (animatedValue.value * 15) + 70
    return {
      width
    }
  })

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
    {dropDownData.map(({ key, title }, index) => {
      const isSelected = form[key]
      return (
        <View key={`key-${index}`} style={styles.DropDownItem}>
          <CheckBox
                  checkedIcon={<Icon name={'checkbox-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
                  uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
                  checked={isSelected}
                  containerStyle={styles.CheckBoxContainerStyle}
                  title={title}
                  onPress={() => updateValue(!isSelected, key)}
                  textStyle={StyleSheet.flatten([styles.SelectionTitle, !isSelected && styles.RadioButtonTitleSelected])}
                />
        </View>
      ) })}
  </View>
  )
  return (
    <Tooltip
        skipAndroidStatusBar={true}
        containerStyle={styles.DropDownContainer}
        backgroundColor={colors.filterActiveBackgroundColor}
        overlayColor={colors.palette.transparent}
        popover={renderPopover()}
        closeOnlyOnBackdropPress={true}
        height={customProps.dropDownHeight}
        width={customProps.dropDownWidth}
      >
        <View key={'button-' + index} style={styles.ButtonContainer}>
            <Animated.View style={styles.ButtonBackground}>
                <Animated.View style={[styles.ButtonBorder, borderColorStyle, widthStyle]}>
                    <CustomReanimatedText style={[styles.TableButtonTitle, titleColorStyle]}>{displayTitle}</CustomReanimatedText>
                    {getNumSelectedFilters(buyInFilterValues, form) > 0 && <Animated.View style={styles.DropdownNumberOfFilters}>
                        <CustomText style={styles.NumberOfFiltersText}>{getNumSelectedFilters(buyInFilterValues)}</CustomText>
                    </Animated.View>}
                    <ReAnimatedIcon name={'loss'} size={14} style={[styles.DownArrowIcon, titleColorStyle]} />
                </Animated.View>
            </Animated.View>
        </View>
      </Tooltip>
  )
}
