import { JSX } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/core'

import { getImage } from '@assets'
import { useStores } from '@models'
import { NUDGE_TYPES } from '@constants'
import { styles } from './home-screen-nudges.styles'
import { COUNTDOWN_FORMAT, DATE_FORMAT, getCountDownInDHMSFormat, getFormattedDate } from '@services'
import TimerContainer from '../../../../components/nudge/assets/timer-container.svg'
import { CustomImage, CustomPressable, CustomText, CustomView, NudgeV2 } from '@components'
import { trackEventCleverTap, TRACK_EVENTS } from '@utils'

export const MyTicketsNudge = observer((props: { onCloseNudge: FunctionType; type: string }) => {
  const { onCloseNudge, type } = props

  const navigation = useNavigation()
  const store = useStores()

  const handleOnClose = (): void => {
    onCloseNudge({ type: type })
  }

  const LeftIconComponent = (): JSX.Element => {
    const isNewTicket = type === NUDGE_TYPES.MY_NEW_TICKET_NUDGE

    let expiryTime = 0
    if (!isNewTicket) {
      const expiryTimestamp = store.UserTicketsV2Store?.activeTickets[0]?.ticketExpiryTimestamp
      if (expiryTimestamp) {
        const timeLeftMs = expiryTimestamp - Date.now()
        if (timeLeftMs > 0 && timeLeftMs < 24 * 60 * 60 * 1000) {
          expiryTime = timeLeftMs
        }
      }
    }

    const { title, isRefundable, ticketAmount, ticketExpiryTimestamp, isGroupTicket } = store.UserTicketsV2Store?.activeTickets[0] || {}

    const handleToNavigateMyTickets = (): void => {
      trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_NUDGE_CLICKED, store.AuthStore, {
        nudge_type: type,
        tournament_name: title,
        refundable: isRefundable,
        is_group_ticket: isGroupTicket,
        buy_in: ticketAmount,
        expiry_date: getFormattedDate(ticketExpiryTimestamp, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)
      })
      navigation.navigate('DrawerMyTickets')
      isNewTicket ? store.UserTicketsV2Store.updateNewTicketNudge(false) : store.UserTicketsV2Store.updateExpiringTicketNudge(false)
    }

    return (
      <>
        <CustomPressable animated={false} onPress={handleToNavigateMyTickets} style={styles.MyTicketsNudgeContainer}>
          <CustomImage style={styles.MyTicketsNudgeImage} source={getImage('image_ticket_nudge_ticket')} />
          <CustomText style={styles.MyTicketsNudgeText}>{isNewTicket ? 'You\'ve recieved new tickets' : 'Ticket expiring soon'}</CustomText>
          <CustomImage style={styles.RightArrowImage} source={getImage('image_ticket_nudge_right_icon')} />
        </CustomPressable>

        {!isNewTicket && Boolean(expiryTime) && (
          <>
            <TimerContainer style={styles.TimerContainer} />
            <CustomView style={styles.RectImage}>
              <CustomText style={styles.TimerText}>{getCountDownInDHMSFormat(expiryTime, COUNTDOWN_FORMAT.hms)}</CustomText>
            </CustomView>
          </>
        )}
      </>
    )
  }

  return (
    <NudgeV2
      title=""
      actionText={'View Tickets'}
      onClose={handleOnClose}
      LeftIconComponent={LeftIconComponent}
      containerStyle={{}}
      showDismissIcon={true}
    />
  )
})
