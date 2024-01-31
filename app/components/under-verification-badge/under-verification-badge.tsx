import { CustomText, CustomView } from '@components'
import React from 'react'
import { makeStyles } from './under-verification-badge.styles'
import { useTheme } from '@theme'

export const UnderVerificationBadge = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    <CustomView style={styles.UnderVerificationBox}>
      <CustomText style={styles.UnderVerificationText}>{`Under \nverification`}</CustomText>
    </CustomView>
  )
}
