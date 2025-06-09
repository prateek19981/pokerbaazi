import React from 'react'
import { getImage } from '@assets'
import { styles } from './remaining-time.styles'
import { CustomView, CustomImage, CustomFastText } from '@components'

interface RemainingTimeProps {
  timeLeft: string
}

export const RemainingTime: React.FunctionComponent<RemainingTimeProps> = ({ timeLeft }) => {

  const isValid = /^0-\d+h:0-\d+m$/.test(timeLeft)

  return (
    <CustomView style={styles.TicketExpiryContainer}>
      <CustomImage source={getImage('image_ticket_details_time_icon')} resizeMode="contain" style={styles.TimerIcon} />

      <CustomFastText style={styles.TicketExpiryText}>
        {isValid ? 'Ticket Expired' : 'Ticket Expiry:'} <CustomFastText style={styles.TicketExpiryDays}>{isValid ? '' : timeLeft}</CustomFastText>
      </CustomFastText>
    </CustomView>
  )

}