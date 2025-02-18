import { IDealMakingInfo, IUserDealData } from '@baazi-games/connector-services'
import { SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import {
  CheckboxButtonGlow,
  CircularProgress,
  CircularProgressRef,
  CustomFastText,
  CustomTouchableOpacity,
  Icon,
  LoadProgressV2,
  ModalType,
  SwipeModal
} from '@components'
import { colors } from '@theme'
import { translate } from '@translate'
import { animateTiming } from '@utils'
import React, { ForwardedRef, forwardRef, JSX, memo, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import Reanimated, { FadeIn, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { DealRow } from './deal-row/deal-row'

import { FOOTER_HEIGHT, LABEL_HEIGHT, ROW_HEIGHT, styles } from './poker-modal-deal-new.style'

const tableHeader = ['Rank', 'Player', 'Stack', 'Payout', 'ICM', 'Deal']
const ANIMATION_DURATION = 1000

const RowHeader = (): JSX.Element => (
  <View style={styles.TableHeaderContainer}>
    <CustomFastText style={[styles.TitleText, styles.RankText]}>{tableHeader[0]}</CustomFastText>
    <CustomFastText style={[styles.TitleText, styles.UsernameText]}>{tableHeader[1]}</CustomFastText>
    <CustomFastText style={[styles.TitleText, styles.StackText]}>{tableHeader[2]}</CustomFastText>
    <CustomFastText style={[styles.TitleText, styles.PayoutText]}>{tableHeader[3]}</CustomFastText>
    <CustomFastText style={[styles.TitleText, styles.IcmText]}>{tableHeader[4]}</CustomFastText>
    <CustomFastText style={[styles.TitleText, styles.DealText]}>{tableHeader[5]}</CustomFastText>
  </View>
)

const Loader = ({ playerCount = 2 }: { playerCount: number }): JSX.Element => {
  const height = LABEL_HEIGHT + FOOTER_HEIGHT + playerCount * ROW_HEIGHT
  return (
    <LoadProgressV2
      isForceDark={true}
      showLoaderText={false}
      absoluteCenter={false}
      containerStyle={[styles.LoaderContainer, { height }]}
    />
  )
}

export interface PokerModalDealNewRef {
  show: () => void
  hide: (forceClose?: boolean) => void
  updateData: (data: IDealMakingInfo) => void
}

interface PokerModalDealNewProps {
  table: PokerTableViewNew
  sharedComponents: SharedComponentsRef
}

export const PokerModalDealNew = memo(forwardRef((props: PokerModalDealNewProps, ref: ForwardedRef<PokerModalDealNewRef>) => {
  const { table, sharedComponents } = props
  const [isVisible, setIsVisible] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [dealsData, setDealsData] = useState<IUserDealData[]>([])
  const [dealAccepted, setDealAccepted] = useState<boolean>(false)
  const [remainingSecsInTime, setRemainingSecsInTime] = useState<number>(0)
  const [countdownTimer, setCountdownTimer] = useState<number>(0)
  const [dealInProgress, setDealInProgress] = useState<boolean>(false)

  // TODO: Can remove below ref after fixing bug in SwipeModal. Current SwipeModal caches the reference of hide function prop
  const dealInProgressRef = useRef<boolean>(false)

  const dealModalRef = useRef<SwipeModalRef>(null)
  const dealTimerRef = useRef<Timeout>(null)
  const timerProgressRef = useRef<CircularProgressRef>(null)

  const animatedValue = useSharedValue<number>(1)

  const animatedOpacity = useAnimatedStyle(() => ({
    opacity: animatedValue.value
  }))

  const decreaseCountdown = useRef(() => {
    setCountdownTimer((prevState: number) => (prevState > 0 ? prevState - 1 : 0))
  }).current

  const resetTimer = useRef(() => {
    if (dealTimerRef.current) {
      clearInterval(dealTimerRef.current)
    }
  }).current

  const updateData = useCallback((data: IDealMakingInfo): void => {
    const { userDealData, isDealAccepted, remainingSeconds = 0, isDealInProgress = false } = data
    setDealAccepted(isDealAccepted)
    dealInProgressRef.current = isDealInProgress
    setDealInProgress(isDealInProgress)
    setRemainingSecsInTime(Math.floor(remainingSeconds))

    animatedValue.value = 1

    if (isVisible && !isDealInProgress) {
      setDealsData((prevData: IUserDealData[]) => {
        const newDealsData: IUserDealData[] = []
        userDealData.forEach((dealData: IUserDealData) => {
          const previousValue = prevData.find((item) => item.userName === dealData.userName)?.icm
          if (previousValue && previousValue > dealData.icm) {
            newDealsData.push({ ...dealData, movedDown: true, movedUp: false })
          } else if (previousValue && previousValue < dealData.icm) {
            newDealsData.push({ ...dealData, movedDown: false, movedUp: true })
          } else {
            newDealsData.push({ ...dealData, movedDown: false, movedUp: false })
          }
        })
        return newDealsData
      })
    } else {
      setDealsData(userDealData)
    }

    if (isDealInProgress) {
      setIsVisible(true)
    }
    animateTiming(animatedValue, 0, { duration: ANIMATION_DURATION })

    setIsLoading(false)
  }, [isVisible])

  const getData = useRef(() => {
    table.c?.getDealMakingData()
  }).current

  const onModalHide = useRef(() => {
    setIsVisible(false)
    setIsLoading(false)
    // TODO: Reset all values here
  }).current

  const hide = useRef((forceClose: boolean = false) => {
    if (!dealInProgressRef.current || forceClose) {
      resetTimer()
      dealModalRef.current?.hide()
    }
  }).current

  const show = useRef((): void => {
    setIsLoading(true)
    setIsVisible(true)
    getData()
  }).current

  const onAgreeICM = useCallback(() => {
    table.c?.agreeDealMaking(!dealAccepted)
  }, [dealAccepted])

  const onRejectDeal = useRef(() => {
    table.c?.agreeDealMaking(false)
    hide(true)
  }).current

  const onInfoPress = useRef((): void => {
    sharedComponents.commonModal.current?.show({
      message: translate('tableTourneyMessages.tourneyDealInfo'),
      header: 'Tournament Deal'
    })
  }).current

  useImperativeHandle(ref, () => ({ show, hide, updateData }))

  useEffect(() => {
    if (countdownTimer > 0) {
      if (remainingSecsInTime > 0) {
        const animateValue: number = (100 * countdownTimer) / remainingSecsInTime
        timerProgressRef.current?.animate(animateValue, 500)
      }
    } else {
      hide(true)
    }
  }, [countdownTimer, remainingSecsInTime])

  useEffect(() => {
    if (remainingSecsInTime > 0) {
      setCountdownTimer(remainingSecsInTime)
      if (dealTimerRef.current) {
        clearInterval(dealTimerRef.current)
      }
      dealTimerRef.current = setInterval(decreaseCountdown, 1000)
    } else {
      hide(true)
      if (dealTimerRef.current) {
        clearInterval(dealTimerRef.current)
      }
    }
  }, [remainingSecsInTime])

  useEffect(() => resetTimer, [])

  if (!isVisible) {
    return null
  }

  return (
    <SwipeModal
      isVisible={true}
      tag={'PokerModalDealMakingNew'}
      ref={dealModalRef}
      onBackdropPress={hide}
      showHeader={false}
      modalType={ModalType.NON_ANIMATED}
      onModalHide={onModalHide}
      modalStyle={styles.Modal}
    >
      <View style={styles.Container}>
        <View style={styles.Header}>
          <CustomFastText style={styles.HeaderText}>Deal Making</CustomFastText>
          <CustomTouchableOpacity style={styles.QuestionMarkContainer} onPress={onInfoPress}>
            <Icon name={'healp'} style={styles.QuestionMark} size={20} />
          </CustomTouchableOpacity>
          {dealInProgress && countdownTimer > 0
            ? (
              <View style={styles.ProgressContainer}>
                <CircularProgress
                  ref={timerProgressRef}
                  size={18}
                  width={2}
                  value={100}
                  tintColor={colors.palette.blue06}
                  backgroundColor={colors.palette.transparent}
                  initialValue={100}
                />
                <View style={styles.ProgressNumberContainer}>
                  <CustomFastText style={styles.ProgressNumberText} numberOfLines={1}>
                    {countdownTimer}
                  </CustomFastText>
                </View>
              </View>
            )
            : null}
        </View>
        {isLoading
          ? (
            <Loader playerCount={dealsData.length} />
          )
          : (
            <Reanimated.View entering={FadeIn}>
              <View style={styles.ContentContainer}>
                <RowHeader />
                <View style={styles.RowContainer}>
                  {dealsData.map((deal, indexRow) => (
                    <DealRow
                      key={indexRow}
                      deal={deal}
                      indexRow={indexRow}
                      animatedValue={animatedValue}
                      animatedOpacity={animatedOpacity}
                    />
                  ))}
                </View>
              </View>
              <View style={styles.ButtonContainer}>
                {dealInProgress
                  ? (
                    <>
                      <CustomTouchableOpacity style={styles.ButtonReject} onPress={onRejectDeal}>
                        <CustomFastText style={styles.RejectButtonText}>Reject Deal</CustomFastText>
                      </CustomTouchableOpacity>
                      <CustomFastText style={styles.DealInfoText}>Deal will be auto accepted unless you reject it</CustomFastText>
                    </>
                  )
                  : (
                    <>
                      <CheckboxButtonGlow
                        containerStyle={styles.GlowButtonContainer}
                        onPress={onAgreeICM}
                        title={'Agree ICM Chop Deal'}
                        isChecked={dealAccepted}
                        titleStyle={styles.ButtonText}
                      />
                      <CustomFastText style={styles.DealInfoText}>
                        Current ICM payouts as per stack at the starting of the hand
                      </CustomFastText>
                    </>
                  )}
              </View>
            </Reanimated.View>
          )}
      </View>
    </SwipeModal>
  )
}))

PokerModalDealNew.displayName = 'PokerModalDealNew'
