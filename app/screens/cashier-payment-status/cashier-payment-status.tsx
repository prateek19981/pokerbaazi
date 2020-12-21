import React, { useEffect } from 'react'
import { View, Text } from 'react-native'
import { observer } from 'mobx-react-lite'
import { LoadProgress, ScreenHeader } from '@components'
import { styles } from './cashier-payment-status.styles'
import { useStores } from '@models'

const ScreenID = 'Cashier.PaymentStatus'

export const CahierPaymentStatus = observer(() => {
  const rootStore = useStores()
  const { getPaymentStatus, isGettingPaymentStatus, paymentStatusInfo } = rootStore.PaymentStore

  useEffect(() => { getPaymentStatus(ScreenID) }, [])

  return (
    <View style={styles.FullFlex}>
      <ScreenHeader title={`Payment  ${paymentStatusInfo.paymentStatus || 'Status'}`} />
      {isGettingPaymentStatus ? (
        <LoadProgress visible={true}/>
      ) : (
        <View style={styles.FullFlex}>
          <Text>{paymentStatusInfo.paymentStatus}</Text>
        </View>
      )}
    </View>
  )
})
