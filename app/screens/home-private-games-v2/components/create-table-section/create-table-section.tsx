import React, { memo, useEffect, useMemo } from 'react'

import { CardView, CustomFastText, CustomTouchableOpacity, Icon, Switch } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './create-table-section.styles'
import { SettingItem } from '../setting-item/setting-item'
import Reanimated, { Extrapolation, interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { ISectionParams } from '@screens'
import { useStores } from '@models'

export enum ToggleType {
  Switch = 'SWITCH',
  Arrow = 'ARROW'
}

export interface CreateTableSectionProps {
  keyIndex: number
  shouldShow: boolean
  label: string
  formOptions: any
  handleOptionChange: FunctionType
  handleSingleSlider: FunctionType
  handleDualSlider: FunctionType
  height: number
  toggleType: ToggleType
  shouldRotate?: boolean
  switchValue?: any
  onSwitchValueChange?: (value, index) => void
  onPress?: FunctionType
  handleSwitch?: FunctionType
  enabledUserIdsForEvChop?: number[]
}

const CreateTableSectionComponent = (props: CreateTableSectionProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const {
    keyIndex,
    shouldRotate,
    shouldShow,
    onPress,
    label,
    formOptions,
    handleOptionChange,
    handleSingleSlider,
    handleDualSlider,
    toggleType,
    height,
    switchValue,
    onSwitchValueChange,
    handleSwitch,
    enabledUserIdsForEvChop,
  } = props

  const animatedSharedValue = useSharedValue(shouldShow ? 1 : (shouldRotate ? 1 : 0), true)

  const arrowStyle = useAnimatedStyle(() => {
    const rotate = interpolate(animatedSharedValue.value, [0, 1], [0, 180], Extrapolation.CLAMP)
    return { transform: [{ rotate: `${rotate}deg` }] }
  })

  const containerStyle = useAnimatedStyle(() => {
    const animatedHeight = interpolate(animatedSharedValue.value, [0, 1], [0, height], Extrapolation.CLAMP)
    return { height: animatedHeight, opacity: animatedSharedValue.value, marginRight: 20 }
  })

  const Toggle = useMemo(() => {
    if (toggleType === ToggleType.Arrow) {
      return (
        <Reanimated.View style={arrowStyle}>
          <Icon style={styles.Arrow} name={'table-arrow-down'} color={colors.headerTitleColorAlternate} size={16} />
        </Reanimated.View>
      )
    } else if (toggleType === ToggleType.Switch) {
      return (
        <Switch
          value={switchValue}
          onValueChange={(value) => onSwitchValueChange(value, keyIndex)}
          activeTrackColor={colors.palette.blue100}
          isShowAnimation={true}
        />
      )
    }
    return null
  }, [toggleType, switchValue, onSwitchValueChange])

  const onPressHeader = () => { onPress && onPress() }

  useEffect(() => {
    const toValue = shouldShow ? 1 : (shouldRotate ? 1 : 0)
    animatedSharedValue.value = withTiming(toValue, { duration: 250 })
  }, [shouldRotate, shouldShow])

  return (
    <CardView key={keyIndex} style={styles.CardView}>
      <CustomTouchableOpacity onPress={onPressHeader} style={styles.SettingsHeader}>
        <CustomFastText style={styles.SettingsHeaderText}>{label}</CustomFastText>
        {Toggle}
      </CustomTouchableOpacity>
      <Reanimated.View style={[styles.AnimationContainer, containerStyle]}>
        {Object.values(formOptions).map((item: ISectionParams, index) => {
          if (item.key === 'isEvChopAllowed' && enabledUserIdsForEvChop?.length && !enabledUserIdsForEvChop.includes(store.AuthStore.userId)) {
            return null
          }
          return (
            <SettingItem
              key={index}
              item={item}
              settingsIndex={keyIndex}
              handleSwitch={handleSwitch}
              handleDualSlider={handleDualSlider}
              handleOptionChange={handleOptionChange}
              handleSingleSlider={handleSingleSlider}
            />
          )
        })}
      </Reanimated.View>
    </CardView>
  )
}

export const CreateTableSection = memo(CreateTableSectionComponent)
