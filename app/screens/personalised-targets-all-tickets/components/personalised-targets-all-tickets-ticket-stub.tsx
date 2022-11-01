import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomImageBackground, CustomText } from '@components'
import { useTheme } from '@theme'
import { images } from '@utils'

import { makeStyles } from './personalised-targets-all-tickets-ticket-stub.styles'

type PersonalisedTargetTicketStubProps = {
  ticketHeader: string,
  ticketDate: string,
  ticketTime: string,
}

export const PersonalisedTargetTicketStub: React.FunctionComponent<PersonalisedTargetTicketStubProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { ticketHeader, ticketDate, ticketTime } = props
  return (
    <>
      <View style={styles.TicketStubContainer}>
        <CustomImageBackground source={images['image_ticket_stub_bg']} resizeMode={'cover'} style={styles.TicketStub} >
          <View style={styles.TextContainer}>
            <CustomText numberOfLines={1} style={styles.TicketText}>{ticketHeader}</CustomText>
          </View>
          <CustomImage source={images['image_dotted_divider']} resizeMode={'contain'} style={styles.DottedDivider} />
          <View style={styles.DateTimeContainer}>
            <CustomText style={styles.TicketText}>{ticketTime}</CustomText>
            <CustomText style={styles.DateText}>{ticketDate}</CustomText>
          </View>
        </CustomImageBackground>
      </View>
    </>
  )
}
