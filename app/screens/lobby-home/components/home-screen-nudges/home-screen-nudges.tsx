import { observer } from 'mobx-react-lite'
import React, { useEffect, useRef, useState } from 'react'

import { CustomLinearGradient, PaymentNudge, ReanimatedCarouselRef, TinyCarouselReanimated } from '@components'
import { StoreRef, useStores } from '@models'
import { parseBool } from '@utils'

import { NUDGE_TYPES } from '@constants'
import { colors } from '@theme'
import NudgeStatusPolling from '../../../../components/cashier-payment-pending/nudge-status-polling'
import { AppUpdateNudge } from './app-update-nudge'
import { styles } from './home-screen-nudges.styles'
import { MissionAvailableNudge } from './mission-nudge'
import { BirthdayNudge } from './birthday-nudge'
import { TransactionNudge } from './transaction-nudge'

interface HomeScreenNudgesProps {
  onMissionNudgePress: FunctionType
}

export const HomeScreenNudges: React.FunctionComponent<HomeScreenNudgesProps> = observer((props: HomeScreenNudgesProps) => {
  const carouselRef = useRef<ReanimatedCarouselRef>(null)
  const store = useStores()

  const {

    tdsDeductionDetailsFetched,
    txnNudgesFetched

  } = store.CashierStore
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [nudgeList, setNudgeList] = useState<{ nudgeType: string; txnid?: string }[]>([])

  const { isMissionNudgeActive, isBirthdayTaskNudgeActive } = store.MissionsStore
  const { updateNudgeVisible, setUpdateNudgeVisible, showUpdateNudge } = store.AppUpdateStore

  useEffect(() => {
    setUpdateNudgeVisible(parseBool(showUpdateNudge))
  }, [])

  useEffect(() => {
    setNudgeList(prevNudgeList => {
      let homeNudge = [...prevNudgeList]

      const birthdayTaskNudgeExists = homeNudge.some(item => item.nudgeType === NUDGE_TYPES.BIRTHDAY_NUDGE)

      if (isBirthdayTaskNudgeActive && !birthdayTaskNudgeExists) {
        homeNudge.push({ nudgeType: NUDGE_TYPES.BIRTHDAY_NUDGE })
      } else if (!isBirthdayTaskNudgeActive && birthdayTaskNudgeExists) {
        homeNudge = homeNudge.filter(item => item.nudgeType !== NUDGE_TYPES.BIRTHDAY_NUDGE)
      }
      return sortList(homeNudge)

    })

  }, [isBirthdayTaskNudgeActive])

  useEffect(() => {
    setNudgeList(prevNudgeList => {
      let homeNudge = [...prevNudgeList]

      const missionNudgeExists = homeNudge.some(item => item.nudgeType === NUDGE_TYPES.MISSION_NUDGE)

      if (isMissionNudgeActive && !missionNudgeExists) {
        homeNudge.push({ nudgeType: NUDGE_TYPES.MISSION_NUDGE })
      } else if (!isMissionNudgeActive && missionNudgeExists) {
        homeNudge = homeNudge.filter(item => item.nudgeType !== NUDGE_TYPES.MISSION_NUDGE)
      }
      return sortList(homeNudge)

    })

  }, [isMissionNudgeActive])

  useEffect(() => {
    setNudgeList(prevNudgeList => {
      let homeNudge = [...prevNudgeList]

      const appUpdateNudgeExists = homeNudge.some(item => item.nudgeType === NUDGE_TYPES.APP_UPDATE_NUDGE)

      if (updateNudgeVisible && !appUpdateNudgeExists) {
        homeNudge.push({ nudgeType: NUDGE_TYPES.APP_UPDATE_NUDGE })
      } else if (!updateNudgeVisible && appUpdateNudgeExists) {
        homeNudge = homeNudge.filter(item => item.nudgeType !== NUDGE_TYPES.APP_UPDATE_NUDGE)
      }
      return sortList(homeNudge)
    })

  }, [updateNudgeVisible])

  const updateTransactionsList: FunctionType = (items) => {
    setNudgeList(nudges => {
      const updatedNudgeList = nudges.filter(item => item.nudgeType !== NUDGE_TYPES.TXN_NUDGE)
      return sortList([...updatedNudgeList, ...items])
    })
  }

  TransactionNudge(updateTransactionsList, store.CashierStore)

  const onCloseNudge = (data: { type: string; id: any }) => {
    let filterArr: { nudgeType: string; txnid?: string }[] = []
    if (data.type === NUDGE_TYPES.APP_UPDATE_NUDGE && nudgeList[nudgeList.length - 1].nudgeType === NUDGE_TYPES.APP_UPDATE_NUDGE) {

      carouselRef.current?.prev()

    }
    else if (data.type === NUDGE_TYPES.MISSION_NUDGE && nudgeList[nudgeList.length - 1].nudgeType === NUDGE_TYPES.MISSION_NUDGE) {
      carouselRef.current?.prev()

    }
    else if (data.type === NUDGE_TYPES.BIRTHDAY_NUDGE && nudgeList[nudgeList.length - 1].nudgeType === NUDGE_TYPES.BIRTHDAY_NUDGE) {
      carouselRef.current?.prev()

    }
    else if (data.type === NUDGE_TYPES.TXN_NUDGE && nudgeList[nudgeList.length - 1].nudgeType === NUDGE_TYPES.TXN_NUDGE) {
      filterArr = nudgeList.filter(item => item.txnid === data?.id && nudgeList[nudgeList.length - 1].txnid === data?.id)
      if (filterArr.length > 0) {
        carouselRef.current?.prev()

      }
    }

  }

  const sortList = (list: { nudgeType: string; txnid?: string }[]) => {
    const typeOrder = [NUDGE_TYPES.TDS_DEDUCTION_PRE_NUDGE, NUDGE_TYPES.TXN_NUDGE, NUDGE_TYPES.APP_UPDATE_NUDGE, NUDGE_TYPES.BIRTHDAY_NUDGE, NUDGE_TYPES.MISSION_NUDGE]
    const sortedList = [...list]
    sortedList.sort((item1, item2) =>
      typeOrder.indexOf(item1.nudgeType) - typeOrder.indexOf(item2.nudgeType))
    return sortedList

  }

  useEffect(() => {
    setActiveIndex(carouselRef?.current?.getCurrentIndex() ?? 0)
  }, [carouselRef])

  const isAppMinimized = store.isAppMinimized

  return (
    <>
      <NudgeStatusPolling />

      {nudgeList && nudgeList.length > 0 && tdsDeductionDetailsFetched && txnNudgesFetched && <CustomLinearGradient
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
            }
            else if (item?.nudgeType === NUDGE_TYPES.MISSION_NUDGE) {

              return (<MissionAvailableNudge onCloseNudge={onCloseNudge} onPress={props.onMissionNudgePress} />)
            } else if (item?.nudgeType === NUDGE_TYPES.APP_UPDATE_NUDGE) {
              return (<AppUpdateNudge onCloseNudge={onCloseNudge} />)
            } else if (item?.nudgeType === NUDGE_TYPES.BIRTHDAY_NUDGE){
              return (<BirthdayNudge onCloseNudge={onCloseNudge} />)
            }
            return (<></>)
          }}
          autoplay={false}
          showPaginationDots={nudgeList.length > 1}
          paginationStyle={styles.PaginationDots}
          height={78}
          loop={false}
          paginationDotActiveScale={1.2}
          paginationDotInactiveScale={0.9}
          activeIndex={activeIndex}
        />
      </CustomLinearGradient>}
    </>
  )
})
