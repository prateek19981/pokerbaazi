import React, { memo } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CardView, CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, getDurationFromNow, images } from '@utils'
import { useTheme } from '@theme'

import ExpiredIcon from './assets/expired-icon.svg'
import UsedIcon from './assets/used-icon.svg'

import { ListItemProps } from './list-item.props'
import { makeStyles } from './list-item.styles'
import RefundedIcon from './assets/refunded-icon.svg'
import { getImage } from '@assets'
import { useStores } from '@models'

const ListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {
  const { colors, isDark } = useTheme()
  const store = useStores()
  const { AppStaticConfigStore: { ticketRefundConfig } } = store

  const styles = makeStyles(colors, isDark)
  const { item, tabName, openRefundModal, openConfirmRefundModal } = props
  const isPastTab: boolean = tabName === 'past'
  const navigation = useNavigation()
  const isRefundableTag = tabName === 'upcoming' && item?.isRefundable
  const getTicketIcon = (item) => {
    if (item?.isRefundable) {
      return <RefundedIcon />
    } else if (item.used) {
      return <UsedIcon />
    } else {
      return <ExpiredIcon />
    }
  }
  return (
    <CardView style={isRefundableTag ? styles.MainCardContainerRefundTag : styles.MainCardContainer}>
      <CardView
        isTouchable={tabName !== 'past'}
        style={styles.CardContainer}
        onPress={() => {
          navigation.navigate('DrawerMyTicketsDetails', {
            tournamentName: item.name,
            tournamentStartDate: item.startDate,
            tournamentKey: item.tournamentKey,
            tournamentBuyIn: item.buyIn,
            isRefundable: item.isRefundable,
            refundableAmount: item.refundableAmount
          })
        }}
      >
        <View style={styles.CardContent1}>
          <CustomText style={styles.TicketDate}>{formatDate(item.startDate, DATE_FORMAT.MMM_D_YYYY_h_mm_A)}</CustomText>
          <View style={styles.TicketDescContainer}>
            <View style={styles.TicketDesc}>
              <CustomText style={styles.TicketTournament} numberOfLines={1} ellipsizeMode={'tail'}>
                {item.name}
              </CustomText>
              <CustomText style={styles.TicketType}>{item.type}</CustomText>
            </View>
          </View>
          <View style={styles.TicketWorthContainer}>
            <CustomText style={styles.TicketWorth}>{`${item?.isRefundable && isPastTab ? 'Refunded:' : 'Buy in:'}`}</CustomText>
            <CustomImage style={styles.TicketIcon} source={images.image_buy_in_icon} />
            <CustomText style={styles.TicketValue}>
              {convertNumberToCommasKLC(item?.isRefundable && isPastTab ? item?.refundableAmount : item?.buyIn, true, false, false)}
            </CustomText>
          </View>
        </View>
        <View style={[styles.CardContent2, tabName === 'past' ? styles.Content2Icon : null]}>
          {tabName === 'past'
            ? (
              <>{getTicketIcon(item)}</>
            )
            : (
              <>
                <View style={styles.ArrowWrapper}>
                  <View style={styles.Arrow} hitSlop={styles.ArrowPosition} />
                </View>
                <View style={styles.TicketRemainingContainer}>
                  <CustomText style={styles.TicketRemaining}>{item?.consumedTotal  ? item.consumedTotal : item.tickets && item.tickets.length} available</CustomText>
                </View>
              </>
            )}
        </View>

        {tabName === 'upcoming' && (
          <View style={styles.TicketStatusContainer}>
            <CustomText style={styles.TicketStatusText}>Expires in {getDurationFromNow(item.expireOn)}</CustomText>
          </View>
        )}
      </CardView>
      {isRefundableTag
        ? (
          <CustomTouchableOpacity style={styles.RefundCustomTouchability} onPress={() => openConfirmRefundModal(item)}>
            <CustomView style={styles.RefundContainer}>
              <CustomImage source={getImage('image_refund_ticket')} style={styles.ImageRefundTicket} />
              <CustomText style={styles.RefundNowText}>{ticketRefundConfig.refundNow}</CustomText>
              <CustomTouchableOpacity onPress={() => openRefundModal()} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <Icon name={'info-icon-cashier'} size={14} style={styles.InfoIcon} color={colors.palette.greyA2}  />
              </CustomTouchableOpacity>
            </CustomView>
            <Icon name={'ios-arrow-forward'} size={12} />
          </CustomTouchableOpacity>
        )
        : null}
    </CardView>
  )
}
export const ListItem: React.FunctionComponent<ListItemProps> = memo(ListItemComponent)
