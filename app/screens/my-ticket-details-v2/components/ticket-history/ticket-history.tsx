import { observer } from 'mobx-react-lite'
import React, { JSX, useCallback, useEffect, useMemo } from 'react'
import { useTheme } from '@theme'
import { RemainingTime } from '../remaining-time'
import { EmptyComponent } from '../empty-component'
import { makeStyles } from './ticket-history.styles'
import { TicketHistoryCard } from '../ticket-history-card'
import { CustomButton, CustomView, ReanimatedFlatList } from '@components'
import { MyTicketsHistoryProp } from '@constants'
import { COUNTDOWN_FORMAT, getCountDownInDHMSFormat } from '@services'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { translate } from '@translate'

interface ITabTicketsHistoryProp {
  route: {
    params: {
      ticketGroupId: number | string
    }
  }
}

export const TabTicketsHistory: React.FunctionComponent<ITabTicketsHistoryProp> = observer((props: ITabTicketsHistoryProp) => {
  const { ticketGroupId } = props.route.params || {}
  const { UserTicketsV2Store } = useStores()
  const navigation = useNavigation()

  const item = useMemo(
    () => UserTicketsV2Store.activeTickets.find((t) => t.ticketGroupId === ticketGroupId),
    [UserTicketsV2Store.activeTickets, ticketGroupId]
  )

  const { showTicketHistoryBadge, updateTicketHistoryBadge, updateTicketHistoryNudge, updatePastTicketButton, showPastTicketButton } =
    UserTicketsV2Store

  const ticketHistory = item?.ticketHistory || []
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const expiryTimeInDay =
    item?.ticketExpiryTimestamp != null ? Number(getCountDownInDHMSFormat(item.ticketExpiryTimestamp - Date.now(), COUNTDOWN_FORMAT.D)) : 0
  const expiryTime =
    expiryTimeInDay > 0
      ? `${expiryTimeInDay} Day${expiryTimeInDay > 1 ? 's' : ''}`
      : item?.ticketExpiryTimestamp != null
        ? getCountDownInDHMSFormat(item.ticketExpiryTimestamp - Date.now(), COUNTDOWN_FORMAT.HM_SMALL)
        : ''

  const renderEmptyComponent = (): JSX.Element => (
    <CustomView style={styles.EmptyComponent}>
      <EmptyComponent
        title={translate('myTickets.noHistoryAvailable')}
        subTitle={translate('myTickets.playOrRefund')}
        showNavigationOptions={false}
      />
    </CustomView>
  )

  const renderHistoryCard = useCallback(
    ({ item, index }: { item: MyTicketsHistoryProp; index: number }) => <TicketHistoryCard item={item} index={index} />,
    []
  )

  useEffect(() => {
    if (showTicketHistoryBadge) {
      updateTicketHistoryBadge(false)
      updateTicketHistoryNudge(false)
    }
  }, [showTicketHistoryBadge, updateTicketHistoryBadge, updateTicketHistoryNudge])

  const navigateToPastTickets = (): void => {
    navigation.navigate('Past Tickets', {
      resetScroll: true
    })
    updatePastTicketButton(false)
  }

  const ItemSeparator = (): JSX.Element => <CustomView style={styles.Separator} />

  return (
    <CustomView style={styles.Container}>
      <RemainingTime timeLeft={expiryTime} />
      <CustomView style={styles.ListContainer}>
        <ReanimatedFlatList
          data={ticketHistory}
          renderItem={renderHistoryCard}
          keyExtractor={(item, index) => `${item?.title ?? 'item'}-${index}`}
          ListEmptyComponent={renderEmptyComponent}
          contentContainerStyle={styles.List}
          ItemSeparatorComponent={ItemSeparator}
          showsVerticalScrollIndicator={false}
        />
      </CustomView>
      {showPastTicketButton
        ? (
          <CustomView style={styles.BottomSection}>
            <CustomButton
              title="View Past Tickets"
              type="solid"
              style={styles.PastBtn}
              titleStyle={styles.BtnText}
              onPress={navigateToPastTickets}
            />
          </CustomView>
        )
        : null}
    </CustomView>
  )
})

TabTicketsHistory.displayName = 'TabTicketsHistory'
