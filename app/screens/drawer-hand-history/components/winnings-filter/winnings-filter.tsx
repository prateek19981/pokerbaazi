import React from 'react'
import { CustomView, CustomText, Switch } from '@components'
import { styles } from './winnings-filter.styles'
import { colors } from '@theme'
import { translate } from '@translate'

interface WinningsFilterProps {
  disabled?: boolean
  onValueChange?: FunctionType
  onToggle?: FunctionType
  value: boolean
}

export const WinningsFilter = (props: WinningsFilterProps) => {
  const { disabled, onToggle, onValueChange, value } = props
  return (
    <CustomView style={styles.Container}>
      <CustomText style={styles.WinningsText}>{translate('handHistory.winningsHighToLow')}</CustomText>
      <Switch
        value={value}
        onValueChange={onValueChange}
        onToggle={onToggle}
        disabled={disabled}
        style={styles.Switch}
        thumbStyle={styles.Thumb}
        inActiveTrackColor={colors.palette.greyA6A}
        activeTrackColor={colors.palette.lightblue}
      />
    </CustomView>
  )
}
