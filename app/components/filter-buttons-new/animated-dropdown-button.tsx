import React, { useEffect, useState } from 'react'
import { CheckBox, CustomText, Tooltip } from '@components'
import { View, StyleSheet, Text } from 'react-native'
import { makeStyles } from './filter-buttons.styles'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'
import cloneDeep from 'lodash/cloneDeep'
import { buyInFilterValues } from '../../../home-tourney-filter-modal/home-tourney-filter-modal.presets'
import Animated, { Easing, interpolateColor, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { trackCustomEventFirebase, TRACK_EVENTS } from '@utils'
const ReAnimatedText = Animated.createAnimatedComponent(Text)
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

const customProps = {
  dropDownHeight: 130,
  dropDownWidth: 120
}

const ANIMATION_DURATION = 150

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
  const animatedborder = useSharedValue(buyInFiltered ? 1 : 0)
  const animatedwidth = useSharedValue(buyInFiltered ? 85 : 70)
  const animatedIcon = useSharedValue(buyInFiltered ? 1 : 0)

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
        animatedValue.value = withTiming(1, {
          duration: ANIMATION_DURATION,
          easing: Easing.exp
        })
        animatedwidth.value = withTiming(85, {
          duration: ANIMATION_DURATION,
          easing: Easing.exp
        })
        animatedborder.value = withTiming(1, {
          duration: ANIMATION_DURATION,
          easing: Easing.exp
        })
        animatedIcon.value = withTiming(1, {
          duration: ANIMATION_DURATION,
          easing: Easing.exp
        })
        trackCustomEventFirebase(TRACK_EVENTS.TOURNAMENT_FILTER_APPLIED, store.AuthStore,
          {
            filterName: 'buyIn',
            filterValue: key,
          }
        )
      } else {
        animatedValue.value = withTiming(0, {
          duration: ANIMATION_DURATION,
          easing: Easing.exp
        })
        animatedwidth.value = withTiming(70, {
          duration: ANIMATION_DURATION,
          easing: Easing.exp
        })
        animatedborder.value = withTiming(0, {
          duration: ANIMATION_DURATION,
          easing: Easing.exp
        })
        animatedIcon.value = withTiming(0, {
          duration: ANIMATION_DURATION,
          easing: Easing.exp
        })
      }
      return { ...prevForm, [key]: value }
    })
  }

  const textStyle = useAnimatedStyle(() => {
    return {
      color: interpolateColor(animatedValue.value, [0, 1], [colors.filterInactiveTextColor, colors.filterActiveTextColor])
    }
  })

  const borderStyle = useAnimatedStyle(() => {
    return {
      borderColor: interpolateColor(animatedborder.value, [0, 1], [colors.filterInactiveBorderColor, colors.filterActiveBorderColor])
    }
  })

  const widthStyle = useAnimatedStyle(() => {
    return {
      width: animatedwidth.value
    }
  })

  const iconStyle = useAnimatedStyle(() => {
    return {
      color: interpolateColor(animatedIcon.value, [0, 1], [colors.filterInactiveTextColor, colors.filterActiveTextColor])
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
        height={customProps.dropDownHeight}
        width={customProps.dropDownWidth}
      >
        <View key={'button-' + index} style={styles.ButtonContainer}>
            <Animated.View style={styles.ButtonBackground}>
                <Animated.View style={[styles.ButtonBorder, borderStyle, widthStyle]}>
                    <ReAnimatedText style={[styles.TableButtonTitle, textStyle]}>{displayTitle}</ReAnimatedText>
                    {buyInFiltered && <Animated.View style={styles.DropdownNumberOfFilters}>
                        <CustomText style={styles.NumberOfFiltersText}>{getNumSelectedFilters(buyInFilterValues)}</CustomText>
                    </Animated.View>}
                    <ReAnimatedIcon name={'loss'} size={14} style={[styles.DownArrowIcon, iconStyle]} />
                </Animated.View>
            </Animated.View>
        </View>
      </Tooltip>
  )
}
