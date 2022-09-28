import React from 'react'
import { View, Text } from 'react-native'
import { useTheme } from '@theme'
import { makeStyles } from './ticket-stub.styles'
import { CustomImage, CustomImageBackground, CustomText } from '@components'
import { images } from '@utils'

type TicketStubProps = {
  ticketHeader: string,
  ticketDate: string,
  ticketTime: string,
}

export const TicketStub: React.FunctionComponent<TicketStubProps> = (props) => {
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
          <Text style={styles.TicketText}>{ticketTime}</Text>
          <Text style={styles.DateText}>{ticketDate}</Text>
        </View>
      </CustomImageBackground>
      </View>
    </>
  )
}
