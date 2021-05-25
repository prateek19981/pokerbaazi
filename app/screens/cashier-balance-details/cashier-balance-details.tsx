import * as React from 'react'
import { useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Device } from '@utils'
import { ScreenHeader } from '@components'
import { useStores } from '@models'
import { CashierBalanceDetailsTopNavigator } from '../../navigation/cashier-balance-details-navigator'

const ScreenID = 'Cashier.BalanceDetail'

export interface BalanceDetailsProps {}

export const CashierBalanceDetails: React.FunctionComponent<BalanceDetailsProps> = (props) => {
  const rootStore = useStores()
  const { getWithDrawableBalance } = rootStore.LockedAmountStore

  useEffect(() => { getWithDrawableBalance(ScreenID) }, [])

  return (
    <SafeAreaView edges={Device.isIOS ? ['bottom'] : []} style={{ flex: 1 }}>
      <ScreenHeader title={'Balance Details'}/>
      <CashierBalanceDetailsTopNavigator/>
    </SafeAreaView>
  )
}
