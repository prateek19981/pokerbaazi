import { CustomText, CustomView } from '@components'
import { WithdrawLimitTable } from '../withdraw-limits-table'
import React from 'react'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { makeStyles } from './pop-up-withdraw-limits.styles'

export const PopUpForWithdrawLimits = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const withdrawCountLimitThreshold = store.AppStaticConfigStore?.cashierConfig?.withdrawCountLimitsConfig?.withdrawCountLimitThreshold || 3

  return (
    <CustomView style={styles.WithdrawLimitsPopup}>
      <CustomText style={styles.WithdrawLimitNote}>
        {'This is how your withdrawal count is determined based on different durations-\n'}
        <CustomText style={styles.SemiBoldText}>{'Daily:'}</CustomText>
        {' 00:00:00 to 23:59:59\n'}
        <CustomText style={styles.SemiBoldText}>{'Weekly:'}</CustomText>
        {' Mon to Sun\n'}
        <CustomText style={styles.SemiBoldText}>{'Monthly:'}</CustomText>
        {' 1st to 30th or 31st'}
      </CustomText>
      <WithdrawLimitTable containerStyle={styles.WithdrawLimitsTableContainer} withdrawCountLimitThreshold={withdrawCountLimitThreshold} />
    </CustomView>
  )
}
