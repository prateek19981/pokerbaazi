import { JSX, memo } from 'react'
import {
  DATE_FORMAT,
  TicketListType,
  getFormattedDate,
  COUNTDOWN_FORMAT,
  getCountDownInDHMSFormat,
  convertNumberToCommasKLC
} from '@services'
import { getImage } from '@assets'
import { styles } from './custom-ticket-card.styles'
import { colors } from '@theme'
import { MY_TICKETS_SOURCE_LABEL, MY_TICKETS_TICKET_SOURCE, TOURNEY_LISTING_STATUS, MyTicketsGroupTicketType, TICKET_TYPE } from '@constants'
import { CustomImage, CustomText, CustomPressable, CustomView, Icon } from '@components'
import { useStores } from '@models'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

interface CustomTicketCardProps extends MyTicketsGroupTicketType {
  onNavigate: () => void
  cutOutBgColor?: string
}

const getSourceIcon = (source: MY_TICKETS_TICKET_SOURCE): string => {
  switch (source) {
    case MY_TICKETS_TICKET_SOURCE.DEPOSIT_CODE:
      return 'image_ticket_icon'
    case MY_TICKETS_TICKET_SOURCE.MISSIONS:
      return 'image_active_tickets_missions_icon'
    default:
      return 'image_satellite_icon'
  }
}

export const CustomTicketCard = memo((props: CustomTicketCardProps): JSX.Element => {
  const {
    isRefundable,
    totalTicketCount = 0,
    usedTicketCount = 0,
    isRegistered,
    title,
    ticketStatus = 'ACTIVE',
    isGroupTicket,
    refundedTicketCount = 0,
    expiredTicketCount = 0,
    tournamentStatus = TOURNEY_LISTING_STATUS.REGISTERING,
    tournamentTimestamp,
    ticketExpiryTimestamp = Date.now() + 10000000,
    source = MY_TICKETS_TICKET_SOURCE.BACK_OFFICE,
    ticketAmount = 0,
    onNavigate,
    cutOutBgColor = colors.palette.white,
    ticketType,
    ticketHistory
  } = props

  const store = useStores()
  const remainingTicketCount = (totalTicketCount ?? 0) - ((usedTicketCount ?? 0) + (refundedTicketCount ?? 0) + (expiredTicketCount ?? 0))
  const ticketInfoText =  remainingTicketCount !== totalTicketCount
    ? `${remainingTicketCount}/${totalTicketCount} Tickets remaining`
    : totalTicketCount
      ? `${totalTicketCount} ${totalTicketCount > 1 ? 'Tickets' : 'Ticket'}`
      : ''
  const isLateReg = tournamentStatus === TOURNEY_LISTING_STATUS.LATE_REG && tournamentTimestamp
  const isEnded = [TOURNEY_LISTING_STATUS.FINISHED, TOURNEY_LISTING_STATUS.CANCELLED].includes(tournamentStatus)
  const tourneyTimeText = tournamentTimestamp === 0
    ? 'Cancelled'
    : isLateReg
      ? 'Late Reg: Ends in '
      : tournamentStatus === TOURNEY_LISTING_STATUS.STARTED
        ? 'Started: '
        : [TOURNEY_LISTING_STATUS.FINISHED, TOURNEY_LISTING_STATUS.CANCELLED].includes(tournamentStatus)
          ? 'Ended: '
          : 'Starts: '
  const tourneyTime = isLateReg ? getCountDownInDHMSFormat(tournamentTimestamp - Date.now(), COUNTDOWN_FORMAT.HM_FULL_TEXT) : getFormattedDate(tournamentTimestamp, DATE_FORMAT.D_MMMM_YYYY_at_HH_mm) || 'soon'
  const isActiveTicket = ticketStatus === TicketListType.ACTIVE
  const expiryTimeInDay = Number(getCountDownInDHMSFormat(ticketExpiryTimestamp - Date.now(), COUNTDOWN_FORMAT.D))
  let ticketExpiry = isActiveTicket
    ? expiryTimeInDay > 0
      ? `${expiryTimeInDay} Day${expiryTimeInDay > 1 ? 's' : ''}`
      : getCountDownInDHMSFormat(ticketExpiryTimestamp - Date.now(), COUNTDOWN_FORMAT.HM_SMALL)
    : getFormattedDate(ticketHistory[0]?.timeStamp, DATE_FORMAT.Do_MMMM)
  if (
    typeof ticketExpiry === 'string' &&
    /^0-\d+h:0-\d+m$/.test(ticketExpiry)
  ) {
    ticketExpiry = '00'
  }

  const onTicketCardPress = (): void => {
    onNavigate?.()
  }

  return (
    <CustomPressable animated={false} style={styles.Container} onPress={onTicketCardPress}>
      <CustomView style={[styles.cutOut, styles.leftCut, { backgroundColor: cutOutBgColor }]} />
      <CustomView style={[styles.cutOut, styles.rightCut, { backgroundColor: cutOutBgColor }]} />
      {isGroupTicket && (
        <CustomView style={styles.StackContainer}>
          <CustomView style={styles.FirstStack} />
          <CustomView style={[styles.FirstStack, styles.SecondStack]} />
        </CustomView>
      )}

      <CustomView style={styles.TicketContainer}>
        <CustomView style={styles.TicketHeader}>
          {isActiveTicket
            ? (
              <>
                {isRegistered &&
                <CustomView style={[styles.TicketHeaderView, styles.UsedView]}>
                  <CustomText style={[styles.TicketHeaderText, styles.Register]}>Registered</CustomText>
                </CustomView>
                }

                {isRefundable
                  ? (
                    <CustomView style={styles.TicketHeaderView}>
                      <CustomText style={styles.TicketHeaderText}>Refundable</CustomText>
                    </CustomView>

                  )
                  : (
                    <CustomView style={[styles.TicketHeaderView, styles.NonRefundableTicketHeaderView]}>
                      <CustomText style={[styles.TicketHeaderText, styles.NonRefundable]}>Non-Refundable</CustomText>
                    </CustomView>

                  )}

                {totalTicketCount > 1 &&
                <CustomView style={[styles.TicketHeaderView, styles.TicketCount]}>
                  <CustomText style={[styles.TicketHeaderText, styles.TicketNumber]}>{ticketInfoText}</CustomText>
                </CustomView>}
              </>
            )
            : (
              <>
                {usedTicketCount > 0 && (
                  <CustomView style={[styles.TicketHeaderView, styles.UsedView]}>
                    <CustomText style={[styles.TicketHeaderText, styles.Register]}>{`${usedTicketCount} Used`}</CustomText>
                  </CustomView>

                )}
                {refundedTicketCount > 0 &&
                <CustomView style={styles.TicketHeaderView}>
                  <CustomText style={styles.TicketHeaderText}>{`${refundedTicketCount} Refunded`}</CustomText>
                </CustomView>
                }
                {expiredTicketCount > 0 && (
                  <CustomView style={[styles.TicketHeaderView, styles.NonRefundableTicketHeaderView]}>
                    <CustomText style={[styles.TicketHeaderText, styles.NonRefundable]}>{`${expiredTicketCount} Expired`}</CustomText>
                  </CustomView>

                )}
              </>
            )}
        </CustomView>
        <CustomView style={styles.TicketBody}>
          <CustomView style={styles.TicketBodyLeft}>
            <CustomImage style={styles.TicketIcon} source={ticketType === TICKET_TYPE.TICKET_TYPE_PSL ? getImage('image_psl_icon') : getImage('default_tourney_icon')} />
            <CustomView style={styles.TicketBodyTextWrap}>
              <CustomText style={styles.TicketBodyTitle}>{title}</CustomText>
              {isActiveTicket && !isGroupTicket
                ?  (
                  <CustomText style={[styles.TicketBodySubtitle, isEnded ? styles.EndedText :  isLateReg ? styles.LateRegColor : {}]}>
                    {tourneyTimeText}{tournamentTimestamp === 0 ? '' : tourneyTime}
                  </CustomText>
                )
                : null}
            </CustomView>
          </CustomView>
          <Icon name={'ios-arrow-forward'} color={colors.palette.blue04} size={20} />
        </CustomView>
        <CustomView style={styles.TicketFooterContainer}>
          <CustomView style={styles.TicketFooterContent}>
            <CustomView style={styles.TicketFooterContentWrap}>
              <CustomImage style={styles.TicketFooterContentIcon} resizeMode='contain' source={getImage('ticket_card_buyin_worth')} />
              <CustomText numberOfLines={1} style={styles.TicketFooterContentTitle}>
                {ticketAmount > 1 && ticketType !== TICKET_TYPE.TICKET_TYPE_PSL ? `₹${convertNumberToCommasKLC(ticketAmount)}` : 'Free'}
              </CustomText>
            </CustomView>
            <CustomText style={styles.TicketFooterContentSubtitle}>Worth</CustomText>
          </CustomView>

          <CustomView style={styles.TicketFooterContent}>
            <CustomView style={styles.TicketFooterContentWrap}>
              <CustomImage style={styles.TicketFooterContentIcon} resizeMode='contain' source={getImage(getSourceIcon(source))} />
              <CustomText  style={styles.TicketFooterContentTitle}>
                {ticketType === TICKET_TYPE.TICKET_TYPE_PSL ? 'PSL' : MY_TICKETS_SOURCE_LABEL[source]}
              </CustomText>
            </CustomView>
            <CustomText style={styles.TicketFooterContentSubtitle}>Source</CustomText>
          </CustomView>

          <CustomView style={styles.TicketFooterContent}>
            <CustomView style={styles.TicketFooterContentWrap}>
              <CustomImage style={styles.TicketFooterContentIcon} resizeMode='contain' source={getImage('ticket_card_expiry')} />
              <CustomText
                numberOfLines={1}
                style={[styles.TicketFooterContentTitle, styles.TicketExpiry, expiryTimeInDay || ticketStatus === TicketListType.PAST ? styles.ExpiryInDayColor : {}]}
              >
                {ticketExpiry}
              </CustomText>
            </CustomView>
            <CustomText style={styles.TicketFooterContentSubtitle}>{`${isGroupTicket && isActiveTicket ? 'Group' : isActiveTicket ? 'Ticket' : ''} ${isActiveTicket ? 'Expiry' : 'Updated At'}`}</CustomText>
          </CustomView>
        </CustomView>
      </CustomView>
    </CustomPressable>
  )
})
