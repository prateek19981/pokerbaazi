import React from 'react'
import { CustomLinearGradient, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { View } from 'react-native'
import { SVGS } from '@assets'
import { useTheme } from '@theme'
import { makeStyles } from './new-mode.styles'
import { ModeTypeProps } from '../../withdraw-payment-mode.props'

export const NewMode = (props: ModeTypeProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { testId, selected, onPress, onCancelPress, title, subtitle, editable, showIntroducing } = props

  const checkedIcon = selected ? 'radio-checked' : 'radio-unchecked'
  return (
    <CustomTouchableOpacity testID={testId} onPress={!editable ? onPress : null} activeOpacity={1} style={styles.ModeContainer}>
      <View style={styles.UpiMainRow}>
        <Icon name={checkedIcon} style={styles.CheckedIcon} />

        <CustomView style={styles.NewModeCenterContainer}>
          <CustomView style={styles.RowDirection}>
            <CustomText style={styles.NewModeTitle}>{title}</CustomText>
            {showIntroducing && (
              <CustomLinearGradient colors={['#4AA4F8', '#2E669B']} style={styles.IntroducingContainer}>
                <CustomText style={styles.IntroducingText}>Introducing UPI withdrawals</CustomText>
              </CustomLinearGradient>
            )}
          </CustomView>
          {subtitle && <CustomText style={styles.NewModeSubtitle}>{subtitle}</CustomText>}
        </CustomView>

        {editable && (
          <CustomTouchableOpacity onPress={onCancelPress} style={styles.CancelContainer}>
            <SVGS.RedCross />
            <CustomText style={styles.CancelText}>{'  '}Cancel</CustomText>
          </CustomTouchableOpacity>
        )}
      </View>
    </CustomTouchableOpacity>
  )
}
