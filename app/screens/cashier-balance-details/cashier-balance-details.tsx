import * as React from 'react'
import { useEffect } from 'react'
import { Device } from '@utils'
import { CustomSafeAreaView, ScreenHeader } from '@components'
import { useStores } from '@models'
import { CashierBalanceDetailsTopNavigator } from '../../navigation/cashier-balance-details-navigator'
import { makeStyles } from './cashier-balance-details.style'
import { useTheme } from '@theme'

const screenId = 'Cashier.BalanceDetail'

export interface BalanceDetailsProps {}

export const CashierBalanceDetails: React.FunctionComponent<BalanceDetailsProps> = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const rootStore = useStores()
  const { getWithDrawableBalance } = rootStore.LockedAmountStore

  useEffect(() => {
    getWithDrawableBalance(screenId)
  }, [])

  return (
    <CustomSafeAreaView edges={Device.isIOS ? ['bottom'] : []} style={styles.Flex}>
      <ScreenHeader title={'Balance Details'} />
      <CashierBalanceDetailsTopNavigator />
    </CustomSafeAreaView>
  )
}
