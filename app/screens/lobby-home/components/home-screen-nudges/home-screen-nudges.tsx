import { observer } from 'mobx-react-lite'
import React, { useEffect, useRef, useState } from 'react'

import {
  CustomLinearGradient,
  PaymentNudge,
  PokerBreakNudge,
  ReanimatedCarouselRef,
  TinyCarouselReanimated,
  AccountBlockedNudge
} from '@components'
import { StoreRef, useStores } from '@models'
import { parseBool, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { NUDGE_TYPES } from '@constants'
import { colors } from '@theme'
import NudgeStatusPolling from '../../../../components/cashier-payment-pending/nudge-status-polling'
import { AppUpdateNudge } from './app-update-nudge'
import { styles } from './home-screen-nudges.styles'
import { MissionAvailableNudge } from './mission-nudge'
import { BirthdayNudge } from './birthday-nudge'
import { TransactionNudge } from './transaction-nudge'
import { MyTicketsNudge } from './my-tickets-nudge'

interface HomeScreenNudgesProps {
  onMissionNudgePress: FunctionType
}

export const HomeScreenNudges: React.FunctionComponent<HomeScreenNudgesProps> = observer((props: HomeScreenNudgesProps) => {
  const carouselRef = useRef<ReanimatedCarouselRef>(null)
  const store = useStores()

  const { tdsDeductionDetailsFetched, txnNudgesFetched } = store.CashierStore
  const userFirestoreData = store.AppStateStore.fsUserData

  const [nudgeList, setNudgeList] = useState<{ nudgeType: string; txnid?: string }[]>([])

  const { isMissionNudgeActive, isBirthdayTaskNudgeActive, missionsCount } = store.MissionsStore
  const { updateNudgeVisible, setUpdateNudgeVisible, showUpdateNudge } = store.AppUpdateStore
  const { pokerBreakStatus, pokerBreakEndTime, setRgStatus } = store.ResponsibleGamingStore.PokerBreakStore
  const { showExpiringTicketNudge, showNewTicketNudge } = store.UserTicketsV2Store
  const { myTicketsV2Enabled } = store.AppStaticConfigStore.myTicketsConfig || {}
  const { isAccountBlocked } = store.AppStateStore
  useEffect(() => {
    setUpdateNudgeVisible(parseBool(showUpdateNudge))
  }, [])

  const sortList = (list) => {
    const typeOrder = [
      NUDGE_TYPES.TDS_DEDUCTION_PRE_NUDGE,
      NUDGE_TYPES.BLOCK,
      NUDGE_TYPES.POKER_BREAK,
      NUDGE_TYPES.TXN_NUDGE,
      NUDGE_TYPES.APP_UPDATE_NUDGE,
      NUDGE_TYPES.MISSION_NUDGE,
      NUDGE_TYPES.MY_NEW_TICKET_NUDGE,
      NUDGE_TYPES.MY_EXPIRING_TICKET_NUDGE
    ]
    const sortedList = [...list]
    sortedList.sort((item1, item2) => typeOrder.indexOf(item1.nudgeType) - typeOrder.indexOf(item2.nudgeType))
    return sortedList
  }

  useEffect(() => {
    store.ResponsibleGamingStore.PokerBreakStore.getFireStoreData()
  }, [userFirestoreData])

  useEffect(() => {
    setNudgeList(prevNudgeList => {
      let homeNudge = [...prevNudgeList]
      const updateNudge = (shouldShow: boolean, nudgeType: string): void => {

        const exists = homeNudge.some(item => item.nudgeType === nudgeType)
        if (shouldShow && !exists) {
          trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_NUDGE_APPEARED, store.AuthStore, {
            nudge_type: nudgeType
          })
          homeNudge.push({ nudgeType })
        } else if (!shouldShow && exists) {
          homeNudge = homeNudge.filter(item => item.nudgeType !== nudgeType)
        }
      }

      updateNudge(showExpiringTicketNudge, NUDGE_TYPES.MY_EXPIRING_TICKET_NUDGE)
      updateNudge(showNewTicketNudge, NUDGE_TYPES.MY_NEW_TICKET_NUDGE)

      return sortList(homeNudge)
    })
  }, [showExpiringTicketNudge, showNewTicketNudge])

  useEffect(() => {
    setNudgeList((prevNudgeList) => {
      let homeNudge = [...prevNudgeList]

      const birthdayTaskNudgeExists = homeNudge.some((item) => item.nudgeType === NUDGE_TYPES.BIRTHDAY_NUDGE)

      if (isBirthdayTaskNudgeActive && !birthdayTaskNudgeExists) {
        homeNudge.push({ nudgeType: NUDGE_TYPES.BIRTHDAY_NUDGE })
      } else if (!isBirthdayTaskNudgeActive && birthdayTaskNudgeExists) {
        homeNudge = homeNudge.filter((item) => item.nudgeType !== NUDGE_TYPES.BIRTHDAY_NUDGE)
      }
      return sortList(homeNudge)
    })
  }, [isBirthdayTaskNudgeActive])

  useEffect(() => {
    setNudgeList((prevNudgeList) => {
      let homeNudge = [...prevNudgeList]

      const missionNudgeExists = homeNudge.some((item) => item.nudgeType === NUDGE_TYPES.MISSION_NUDGE)

      if (missionsCount > 0 && isMissionNudgeActive && !missionNudgeExists) {
        homeNudge.push({ nudgeType: NUDGE_TYPES.MISSION_NUDGE })
      } else if ((!isMissionNudgeActive || missionsCount === 0) && missionNudgeExists) {
        homeNudge = homeNudge.filter((item) => item.nudgeType !== NUDGE_TYPES.MISSION_NUDGE)
      }
      return sortList(homeNudge)
    })
  }, [isMissionNudgeActive, missionsCount])

  useEffect(() => {
    setNudgeList((prevNudgeList) => {
      let homeNudge = [...prevNudgeList]
      if (!isAccountBlocked) {
        homeNudge = homeNudge.filter((item) => item.nudgeType !== NUDGE_TYPES.BLOCK)
      }
      if (!pokerBreakStatus || isAccountBlocked) {
        homeNudge = homeNudge.filter((item) => item.nudgeType !== NUDGE_TYPES.POKER_BREAK)
      }
      if (isAccountBlocked) {
        if (homeNudge.findIndex((value) => value.nudgeType === NUDGE_TYPES.BLOCK) === -1) {
          homeNudge.push({ nudgeType: NUDGE_TYPES.BLOCK })
        }
      } else if (pokerBreakStatus) {
        if (homeNudge.findIndex((value) => value.nudgeType === NUDGE_TYPES.POKER_BREAK) === -1) {
          homeNudge.push({ nudgeType: NUDGE_TYPES.POKER_BREAK })
        }
      }
      return sortList(homeNudge)
    })
  }, [pokerBreakStatus, isAccountBlocked])

  useEffect(() => {
    setNudgeList((prevNudgeList) => {
      let homeNudge = [...prevNudgeList]

      const appUpdateNudgeExists = homeNudge.some((item) => item.nudgeType === NUDGE_TYPES.APP_UPDATE_NUDGE)

      if (updateNudgeVisible && !appUpdateNudgeExists) {
        homeNudge.push({ nudgeType: NUDGE_TYPES.APP_UPDATE_NUDGE })
      } else if (!updateNudgeVisible && appUpdateNudgeExists) {
        homeNudge = homeNudge.filter((item) => item.nudgeType !== NUDGE_TYPES.APP_UPDATE_NUDGE)
      }
      return sortList(homeNudge)
    })
  }, [updateNudgeVisible])

  const updateTransactionsList: FunctionType = (items) => {
    setNudgeList((nudges) => {
      const updatedNudgeList = nudges.filter((item) =>    (item.nudgeType !== NUDGE_TYPES.TXN_NUDGE && item.nudgeType !== NUDGE_TYPES.TDS_DEDUCTION_PRE_NUDGE))
      return sortList([...updatedNudgeList, ...items])
    })
  }

  TransactionNudge(updateTransactionsList, store.CashierStore)

  const onCloseNudge = (data: { type: string; id: any }) => {
    let filterArr: { nudgeType: string; txnid?: string }[] = []
    if (data.type === NUDGE_TYPES.APP_UPDATE_NUDGE && nudgeList[nudgeList.length - 1].nudgeType === NUDGE_TYPES.APP_UPDATE_NUDGE) {
      carouselRef.current?.prev()
    } else if (data.type === NUDGE_TYPES.MISSION_NUDGE && nudgeList[nudgeList.length - 1].nudgeType === NUDGE_TYPES.MISSION_NUDGE) {
      carouselRef.current?.prev()
    } else if (data.type === NUDGE_TYPES.BIRTHDAY_NUDGE && nudgeList[nudgeList.length - 1].nudgeType === NUDGE_TYPES.BIRTHDAY_NUDGE) {
      carouselRef.current?.prev()
    } else if (data.type === NUDGE_TYPES.TXN_NUDGE && nudgeList[nudgeList.length - 1].nudgeType === NUDGE_TYPES.TXN_NUDGE) {
      filterArr = nudgeList.filter((item) => item.txnid === data?.id && nudgeList[nudgeList.length - 1].txnid === data?.id)
      if (filterArr.length > 0) {
        carouselRef.current?.prev()
      }
    } else if (
      [NUDGE_TYPES.MY_EXPIRING_TICKET_NUDGE, NUDGE_TYPES.MY_NEW_TICKET_NUDGE].includes(data.type) &&
      [NUDGE_TYPES.MY_EXPIRING_TICKET_NUDGE, NUDGE_TYPES.MY_NEW_TICKET_NUDGE].includes(nudgeList[nudgeList.length - 1].nudgeType)
    ) {
      data.type === NUDGE_TYPES.MY_EXPIRING_TICKET_NUDGE
        ? store.UserTicketsV2Store.updateExpiringTicketNudge(false)
        : store.UserTicketsV2Store.updateNewTicketNudge(false)
      carouselRef.current?.prev()
    }
  }

  const isAppMinimized = store.isAppMinimized

  return (
    <>
      <NudgeStatusPolling />

      {nudgeList && nudgeList.length > 0 && tdsDeductionDetailsFetched && (txnNudgesFetched || pokerBreakStatus || isAccountBlocked) && (
        <CustomLinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          colors={[colors.palette.white00, colors.palette.white]}
          style={styles.CarousalContainer}
        >
          <TinyCarouselReanimated
            carouselRef={carouselRef}
            items={nudgeList}
            renderItem={({ item }) => {
              if (item?.nudgeType === NUDGE_TYPES.TXN_NUDGE || item?.nudgeType === NUDGE_TYPES.TDS_DEDUCTION_PRE_NUDGE) {
                return (
                  <PaymentNudge
                    onCloseNudge={onCloseNudge}
                    transaction={item}
                    isAppMinimized={isAppMinimized}
                    onNudgePress={(transaction) => {
                      StoreRef.store.AppStateStore.setNudgeModalData([transaction])
                    }}
                  />
                )
              } else if (item?.nudgeType === NUDGE_TYPES.MISSION_NUDGE) {
                return <MissionAvailableNudge onCloseNudge={onCloseNudge} onPress={props.onMissionNudgePress} />
              } else if (item?.nudgeType === NUDGE_TYPES.APP_UPDATE_NUDGE) {
                return <AppUpdateNudge onCloseNudge={onCloseNudge} />
              } else if (item?.nudgeType === NUDGE_TYPES.BIRTHDAY_NUDGE) {
                return <BirthdayNudge onCloseNudge={onCloseNudge} />
              } else if (item?.nudgeType === NUDGE_TYPES.POKER_BREAK) {
                return (
                  <PokerBreakNudge
                    endTime={pokerBreakEndTime}
                    timerEndHandler={(): void => {
                      setRgStatus(false, '')
                    }}
                    screenId={'home'}
                  />
                )
              } else if (item?.nudgeType === NUDGE_TYPES.BLOCK) {
                return <AccountBlockedNudge />
              } else if ([NUDGE_TYPES.MY_EXPIRING_TICKET_NUDGE, NUDGE_TYPES.MY_NEW_TICKET_NUDGE].includes(item?.nudgeType) && myTicketsV2Enabled) {
                return <MyTicketsNudge onCloseNudge={onCloseNudge} type={item?.nudgeType} />
              }
              return <></>
            }}
            autoplay={false}
            showPaginationDots={nudgeList.length > 1}
            paginationStyle={styles.PaginationDots}
            height={78}
            loop={false}
            paginationDotActiveScale={1.2}
            paginationDotInactiveScale={0.9}
          />
        </CustomLinearGradient>
      )}
    </>
  )
})
