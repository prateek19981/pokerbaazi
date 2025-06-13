import React, { JSX } from 'react'
import Reanimated, { FadeInUp } from 'react-native-reanimated'

import { useStores } from '@models'
import { CustomFastText } from '../custom-native-components'
import { styles } from './promo-ticket-warning.styles'

export const PromoTicketWarning = ({ customMessage }: { customMessage?: string }): JSX.Element => {

  const store =  useStores()

  const message =  store.AppStaticConfigStore.messageConfig?.tourney?.tournamentPromoDeductionMessage
    || 'Discount/Promo ticket value will be deducted from winnings, except on rebuy with cash or satty tickets'

  return (
    <Reanimated.View style={styles.PromoTicketWrap} entering={FadeInUp.damping(200).stiffness(80)}>
      <CustomFastText style={styles.PromoTicketText}>{customMessage ?? message}</CustomFastText>
    </Reanimated.View>
  )
}