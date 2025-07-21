import React, { useRef, useState } from 'react'
import { CustomView } from '@components'
import { styles } from './my-ticket.styles'
import {
  MY_TICKETS_FILTER_OPTIONS,
  MY_TICKETS_FILTER_TYPE,
  PAST_TICKET_TYPE,
  PAST_TICKETS_DATE_RANGE,
  MY_TICKETS_SOURCE_LABEL,
  MyTicketsGroupTicketType,
  ITicketHistory,
  MyTicketsOpenFilterType,
  MY_TICKETS_FILTER_TICKET_TYPE,
  MY_TICKETS_PAST_SORT_FILTER
} from '@constants'
import { useStores } from '@models'
import { TicketHistoryModal, TicketHistoryModalRef, FilterModalRefProps, MyTicketsFilterModal } from './components'
import { IMyTicketsTabs, MyTicketsNavigator, MyTicketsTabs, NavigatorVariant } from '@navigation'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

export const MyTickets: React.FunctionComponent = () => {
  const modalRef = useRef<FilterModalRefProps>(null)
  const ticketHistoryRef = useRef<TicketHistoryModalRef>(null)
  const [currentType, setCurrentType] = useState<MyTicketsOpenFilterType>(MyTicketsOpenFilterType.ACTIVE)
  const [ticketHistory, setTicketHistory] = useState<ITicketHistory[]>([])
  const [showState, setShowState] = useState<boolean>(false)
  const [source, setSource] = useState<string>('')
  const [tabs, setTabs] = useState<IMyTicketsTabs[]>([...MyTicketsTabs])
  const store = useStores()

  const payload = {
    ticketHistory,
    source: MY_TICKETS_SOURCE_LABEL[source]
  }

  const openTicketHistoryModal = (item: MyTicketsGroupTicketType): void => {
    setTicketHistory(item?.ticketHistory)
    setSource(item?.source)
    ticketHistoryRef.current?.show()
  }

  const openFilterModal = (type: MyTicketsOpenFilterType): void => {
    trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_FILTERS_CLICKED, store.AuthStore)
    setCurrentType(type)
    modalRef.current?.show()
    setShowState(false)
  }

  const onModalClose = (): void => {
    setTimeout(() => {
      setShowState(true)
    }, 200)
  }

  return (
    <CustomView style={styles.Container}>
      <CustomView style={styles.NavigationContainer}>
        <MyTicketsNavigator
          variant={NavigatorVariant.MAIN}
          state={showState}
          tabs={tabs}
          openFilterModal={openFilterModal}
          openTicketHistoryModal={openTicketHistoryModal}
        />
        <MyTicketsFilterModal
          onModalClose={onModalClose}
          data={{
            ...MY_TICKETS_FILTER_OPTIONS,
            [MY_TICKETS_FILTER_TYPE.TYPE]: {
              ...MY_TICKETS_FILTER_OPTIONS[MY_TICKETS_FILTER_TYPE.TYPE],
              key: MY_TICKETS_FILTER_OPTIONS[MY_TICKETS_FILTER_TYPE.TYPE]?.key ?? '',
              label: MY_TICKETS_FILTER_OPTIONS[MY_TICKETS_FILTER_TYPE.TYPE]?.label ?? '',
              filters: currentType === MyTicketsOpenFilterType.PAST ? PAST_TICKET_TYPE : MY_TICKETS_FILTER_TICKET_TYPE
            },
            [MY_TICKETS_FILTER_TYPE.DATE_RANGE]: {
              ...MY_TICKETS_FILTER_OPTIONS[MY_TICKETS_FILTER_TYPE.DATE_RANGE],
              key: MY_TICKETS_FILTER_OPTIONS[MY_TICKETS_FILTER_TYPE.DATE_RANGE]?.key ?? '',
              label: MY_TICKETS_FILTER_OPTIONS[MY_TICKETS_FILTER_TYPE.DATE_RANGE]?.label ?? '',
              filters:
                  currentType === MyTicketsOpenFilterType.PAST
                    ? PAST_TICKETS_DATE_RANGE
                    : (MY_TICKETS_FILTER_OPTIONS[MY_TICKETS_FILTER_TYPE.DATE_RANGE]?.filters ?? [])
            },
            [MY_TICKETS_FILTER_TYPE.SORT]: {
              ...MY_TICKETS_FILTER_OPTIONS[MY_TICKETS_FILTER_TYPE.SORT],
              key: MY_TICKETS_FILTER_OPTIONS[MY_TICKETS_FILTER_TYPE.SORT]?.key ?? '',
              label: MY_TICKETS_FILTER_OPTIONS[MY_TICKETS_FILTER_TYPE.SORT]?.label ?? '',
              filters:
                currentType === MyTicketsOpenFilterType.PAST
                  ? MY_TICKETS_PAST_SORT_FILTER
                  : (MY_TICKETS_FILTER_OPTIONS[MY_TICKETS_FILTER_TYPE.SORT]?.filters ?? [])
            }
          }}
          ref={modalRef}
          type={currentType}
        />
        <TicketHistoryModal ref={ticketHistoryRef} data={payload} onModalClose={onModalClose} />
      </CustomView>
    </CustomView>
  )
}

MyTickets.displayName = 'MyTickets'
