import React, { forwardRef, memo, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { useTheme } from '@theme'
import { delay } from '@utils'
import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'
import LobbyFilterIcon from './assets/lobby-filter-icon.svg'
import { IFilterButtonProps, IFilterButtonRef } from './filter-button.props'

import { makeStyles } from './filter-buttons-new.styles'

const FilterButtonComponent = forwardRef((props: IFilterButtonProps, ref: Ref<IFilterButtonRef>) => {
  const { onPress, title, iconPosition, totalFilterCount, filterKey = '', icon, iconStyle, label = '' } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isSelected, setIsSelected] = useState(false)
  const animatedValueRef = useRef(0)

  const toggleFilter = useCallback(
    async (value: number) => {
      animatedValueRef.current = value
      const newValue = value === 1
      if (isSelected !== newValue) {
        setIsSelected(newValue)
      }
      await delay(100)
    },
    [isSelected]
  )

  useImperativeHandle(ref, () => ({ toggleFilter }))

  useEffect(() => {
    if (!totalFilterCount !== !animatedValueRef.current) {
      toggleFilter(totalFilterCount ? 1 : 0)
    }
  }, [totalFilterCount])

  if (iconPosition === 'left') {
    return (
      <CustomTouchableOpacity
        key={filterKey}
        onPress={() => !!onPress && onPress(filterKey, animatedValueRef.current)}
        style={styles.ButtonContainer}
      >
        <View style={styles.ButtonLeft}>
          {isSelected
            ? (
              <View style={[styles.FiltersOverlayCountContainer, styles.NumberOfFiltersContainer]}>
                <CustomText style={styles.NumberOfFiltersText}>{totalFilterCount}</CustomText>
              </View>
            )
            : (
              <View style={[styles.FiltersOverlayCountContainer, styles.FilterOverlayIconContainer]}>
                <LobbyFilterIcon height={14} width={14} style={styles.FilterOverlayIcon} fill={colors.filterIconColor} />
              </View>
            )}
          <CustomText
            style={[styles.TableButtonTitleMain, isSelected ? styles.TableButtonTitleSelected : styles.TableButtonTitleNotSelected]}
          >
            {title}
          </CustomText>
          <Icon name={'loss'} size={14} style={styles.DownArrowIcon} />
        </View>
        <View style={styles.Triangle} />
      </CustomTouchableOpacity>
    )
  }

  return (
    <CustomTouchableOpacity
      testID={filterKey}
      key={filterKey}
      style={[styles.ButtonBorder, styles.ButtonBorderNormal, isSelected ? styles.ButtonBorderSelected : styles.ButtonBorderNotSelected]}
      onPress={() => !!onPress && onPress(filterKey, animatedValueRef.current, label)}
    >
      {icon ? <CustomImage source={icon} style={[styles.FilterIconStyle, iconStyle]} /> : null}
      <CustomText style={[styles.TableButtonTitle, isSelected ? styles.TableButtonTitleSelected : styles.TableButtonTitleNotSelected]}>
        {title}
      </CustomText>
      {isSelected
        ? (
          <View style={styles.IconContainer}>
            <Icon name={'header-cross'} style={styles.TableRoundButton} color={colors.filterCrossColor} size={16} />
          </View>
        )
        : null}
    </CustomTouchableOpacity>
  )
})

export const FilterButton = memo(FilterButtonComponent)
