import React from 'react'
import Reanimated, { FadeInUp } from 'react-native-reanimated'
import { CustomFastText } from '../custom-native-components'
import { styles } from './promo-ticket-warning.styles'

export const PromoTicketWarning = (): React.JSX.Element => (
  <Reanimated.View style={styles.PromoticketWrap} entering={FadeInUp.damping(200).stiffness(80)}>
    <CustomFastText style={styles.PromoticketText}>{'Promotional / Free ticket worth will be deducted from tournament winnings'}</CustomFastText>
  </Reanimated.View>
)
