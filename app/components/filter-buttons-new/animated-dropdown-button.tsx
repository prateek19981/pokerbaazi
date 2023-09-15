import React, { useCallback, useEffect, useRef, useState } from 'react'
import { CheckBox, CustomAnimatedText, CustomImage, CustomText, Icon, Tooltip } from '@components'
import { Animated, StyleSheet, View, ViewStyle } from 'react-native'
import { makeStyles } from './filter-buttons-new.styles'
import { useTheme } from '@theme'
import { useStores } from '@models'
import cloneDeep from 'lodash/cloneDeep'
import { buyInFilterValues } from '../../screens/home-tourney-filter-modal/home-tourney-filter-modal.presets'
import { TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { observer } from 'mobx-react-lite'

const AnimatedIcon = Animated.createAnimatedComponent(Icon)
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

const ANIMATION_DURATION = 350
const FILTER_WIDTH = 76

export const AnimatedDropdownButton = observer((props: AnimatedDropdownButtonProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { index, displayTitle, dropDownData, icon, iconStyle } = props
  const store = useStores()
  const filter = store.HomeTourneysListStore.filterDetails
  const [form, setForm] = useState<any>(cloneDeep(filter))
  const totalFilters = store.HomeTourneysListStore.filterDetails.buyInCounter
  const buyInFiltered = store.HomeTourneysListStore.filterDetails.isBuyInFilterEnabled
  const animatedValue = useRef(new Animated.Value(buyInFiltered ? 1 : 0)).current

  const getNumSelectedFilters = (options = [], formValue = form) => {
    if (options.length) {
      return options.map(({ key }) => formValue[key]).reduce((prev, c) => (prev as number) + (c ? 1 : 0), 0)
    }
    return 0
  }

  useEffect(() => {
    setForm(cloneDeep(filter))
    Animated.timing(animatedValue, {
      duration: ANIMATION_DURATION,
      toValue: 1,
      useNativeDriver: false
    }).start()
  }, [totalFilters])

  useEffect(() => {
    if (totalFilters === 0) {
      setForm(cloneDeep(filter))
      Animated.timing(animatedValue, {
        duration: ANIMATION_DURATION,
        toValue: 0,
        useNativeDriver: false
      }).start()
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

  const titleColorStyle = {
    color: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [colors.filterInactiveTextColor, colors.filterActiveTextColor],
      extrapolate: 'clamp',
    }),
  }

  const borderColorStyle = {
    borderColor: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [colors.filterInactiveBorderColor, colors.filterActiveBorderColor],
      extrapolate: 'clamp',
    }),
  }

  const backgroundColorStyle = {
    backgroundColor: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [colors.filtersButtonInactiveBackgroundColor, colors.filterActiveBackgroundColor],
      extrapolate: 'clamp',
    }),
  }

  const width = icon && iconStyle?.width ? (FILTER_WIDTH + Number(iconStyle?.width) + 6) : FILTER_WIDTH

  const widthStyle = {
    width: Animated.add(Animated.multiply(animatedValue, 15), width)
  }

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
                  onPress={() => onPressApplyFilter(!isSelected, key)}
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
        <Animated.View key={'button-' + index} style={[styles.ButtonBorder, styles.ButtonBorderNormal, borderColorStyle, widthStyle, backgroundColorStyle]}>
            {icon ? <CustomImage source={icon} style={[styles.FilterIconStyle, iconStyle]} /> : null}
            <CustomAnimatedText style={[styles.TableButtonTitle, titleColorStyle]}>{displayTitle}</CustomAnimatedText>
            {getNumSelectedFilters(buyInFilterValues, form) > 0 && <Animated.View style={styles.DropdownNumberOfFilters}>
                <CustomText style={styles.NumberOfFiltersText}>{getNumSelectedFilters(buyInFilterValues)}</CustomText>
            </Animated.View>}
            <AnimatedIcon name={'loss'} size={14} style={[styles.DownArrowIcon, titleColorStyle]} />
        </Animated.View>
      </Tooltip>
  )
})
