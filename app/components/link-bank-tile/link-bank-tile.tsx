import React from 'react'
import { CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { useTheme } from '@theme'
import { makeStyles } from './link-bank-tile.styles'
import { ViewStyle } from 'react-native'
import { UnderVerificationBadge } from '../under-verification-badge'
import { getBankIcon } from '@constants'

export const LinkBankTile = ({
  containerStyle = {},
  onActionPress,
  BankIconContainerStyle = {},
  iconWidth,
  isUnderVerification = false,
  RenderContent,
  bankIfscCode = '',
}: {
  containerStyle?: ViewStyle
  onActionPress: () => void
  BankIconContainerStyle?: ViewStyle
  iconWidth?: number
  isUnderVerification?: boolean
  RenderContent?: React.ReactNode
  bankIfscCode?: string
}) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const bankIconWith = iconWidth ? { width: iconWidth } : {}
  const CustomBankIcon = getBankIcon(String(bankIfscCode).substring(0, 4))
  return (
    <CustomView style={[styles.Container, containerStyle]}>
      <CustomView style={styles.FlexDirectionRow}>
        <CustomView style={[styles.BankIconContainer, BankIconContainerStyle]}>
          <CustomBankIcon fill={isDark ? colors.palette.white : colors.palette.black212} {...bankIconWith} />
        </CustomView>
        {isUnderVerification && RenderContent ? (
          <CustomView style={styles.BankHeadingContainer}>{RenderContent}</CustomView>
        ) : (
          <CustomView style={styles.BankHeadingContainer}>
            <CustomView style={styles.FlexDirectionRow}>
              <CustomText style={styles.BankTitle}>{'Add Bank Account '}</CustomText>
            </CustomView>
            <CustomView style={styles.FlexDirectionRow}>
              <CustomText style={styles.BankSubTitle}>{'Enter your bank account details'}</CustomText>
            </CustomView>
          </CustomView>
        )}
      </CustomView>
      {isUnderVerification ? (
        <UnderVerificationBadge />
      ) : (
        <CustomTouchableOpacity onPress={onActionPress} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} style={styles.CenteredRow}>
          <CustomText style={styles.ChangeText}>Link Bank</CustomText>
        </CustomTouchableOpacity>
      )}
    </CustomView>
  )
}
