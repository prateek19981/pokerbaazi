import React from 'react'
import { CustomText, CustomTouchableOpacity, CustomView, Icon, UnderVerificationBadge } from '@components'
import { View } from 'react-native'
import { SVGS } from '@assets'
import { useTheme } from '@theme'
import { makeStyles } from './default-mode.styles'
import { ModeTypeProps } from '../../withdraw-payment-mode.props'

export const DefaultMode = (props: ModeTypeProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    testId,
    selected,
    onPress,
    onEditPress,
    onCancelPress,
    title,
    subtitle,
    editable,
    defaultMode,
    disabled,
    isUnderVerification,
    isLoading,
  } = props

  const checkedIcon = selected ? 'radio-checked' : 'radio-unchecked'
  const isDisabled = isLoading || disabled
  return (
    <CustomTouchableOpacity
      testID={testId}
      style={!isDisabled ? styles.ModeContainer : styles.DisabledModeContainer}
      onPress={!isDisabled ? onPress : null}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      <View style={styles.UpiMainRow}>
        <View>
          <Icon name={checkedIcon} style={selected ? styles.CheckedIcon : styles.UncheckedIcon} />
        </View>

        <CustomView style={styles.TitlesContainer}>
          <CustomView style={styles.ModeTitleContainer}>
            <CustomText style={styles.ModeTitle}>{title}</CustomText>
            {defaultMode && (
              <CustomView style={styles.DefaultTag}>
                <CustomText style={styles.DefaultTagText}>DEFAULT</CustomText>
              </CustomView>
            )}
          </CustomView>
          {subtitle && (
            <CustomView style={styles.RowDirection}>
              <CustomText style={styles.ModeSubtitle}>{subtitle} </CustomText>
              <SVGS.VerifiedIcon />
            </CustomView>
          )}
        </CustomView>
        {isUnderVerification && <UnderVerificationBadge />}
        {!editable && selected && (
          <CustomTouchableOpacity
            activeOpacity={isDisabled ? 1 : 0.8}
            onPress={!isDisabled ? onEditPress : null}
            style={styles.EditContainer}
          >
            <SVGS.EditIcon1 fill={isDark ? colors.palette.white : colors.palette.black212} />
          </CustomTouchableOpacity>
        )}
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
