import { IRebuyTimerData } from '@baazi-games/connector-services'
import { SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'

import {
  CircularProgress,
  CircularProgressRef,
  CustomFastText,
  CustomImage,
  CustomScrollView,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  ModalAnimation,
  ModalType,
  PromoTicketWarning,
  SwipeModal,
  Tooltip
} from '@components'
import { SNACKBAR_STATUS, ToasterPriority } from '@constants'
import { PokerTableType, useStores } from '@models'
import { colors, pokerTableLightColors } from '@theme'
import { convertNumberToCommasKLC, Device } from '@utils'
import React, { JSX, forwardRef, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState, Fragment } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { styles } from './poker-modal-rebuy-new.styles'
import { getImage } from '@assets'

export interface IPokerModalRebuyNewRef {
  show: (data: IRebuyTimerData) => void
  hide: () => void
}

interface PokerModalRebuyProps {
  table?: PokerTableType
  onHide?: () => void
  rebuyData?: IRebuyTimerData
}

const renderToolTip = (description: string): JSX.Element => (
  <CustomView style={styles.ToolTipContentContainer} hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}>
    <CustomFastText style={styles.ToolTipContent}>{description}</CustomFastText>
  </CustomView>
)

const RebuyNew = forwardRef((props: PokerModalRebuyProps, ref: Ref<IPokerModalRebuyNewRef>): JSX.Element => {
  const { table, onHide } = props
  const store = useStores()

  const reBuyRef = useRef<SwipeModalRef>(null)
  const rebuyTimerRef = useRef<Timeout>(null)
  const timerProgressRef = useRef<CircularProgressRef>(null)

  const [rebuyTimerData, setRebuyTimerData] = useState<IRebuyTimerData | null>(null)
  const [countdownTimer, setCountdownTimer] = useState<number>(0)
  const [isRebuyPending, setRebuyPending] = useState<boolean>(false)
  const [isRebuy2xPending, setRebuy2xPending] = useState<boolean>(false)
  const [selectedTicket, setSelectedTicket] = useState<number | null>(null)

  const decreaseCountdown = useRef(() => {
    setCountdownTimer((prevState: number) => (prevState > 0 ? prevState - 1 : 0))
  }).current

  const resetTimer = useRef(() => {
    if (rebuyTimerRef.current) {
      clearInterval(rebuyTimerRef.current)
    }
  }).current

  const hide = useRef(() => {
    resetTimer()
    reBuyRef.current?.hide()
  }).current

  const show = (): void => {
    const data = props.rebuyData
    if (data?.time && data.time > 0) {
      setRebuyTimerData(data)
      if (data && data.tickets && data.tickets?.length > 0) {
        setSelectedTicket(data.tickets[0].id)
      }
      setCountdownTimer(data.time)
      if (rebuyTimerRef.current) {
        clearInterval(rebuyTimerRef.current)
      }
      rebuyTimerRef.current = setInterval(decreaseCountdown, 1000)
    } else {
      hide()
      store.ToasterStore.showSnackbar(
        { status: SNACKBAR_STATUS.ERROR, error: `${data?.message}` },
        { translate: false, priority: ToasterPriority.HIGH }
      )
    }
  }

  const onSubmitClick = useCallback(
    async (isDouble: boolean) => {
      isDouble ? setRebuy2xPending(true) : setRebuyPending(true)

      const result = await table.c?.autoReBuyUserChips(!isDouble, isDouble, false, selectedTicket)
      if (result?.success) {
        hide()
        store.ToasterStore.showSnackbar(
          {
            status: SNACKBAR_STATUS.SUCCESS,
            error: isDouble ? 'tableTourneyMessages.tournamentDoubleRebuySuccess' : 'tableTourneyMessages.tournamentRebuySuccess'
          },
          { translate: true, priority: ToasterPriority.HIGH }
        )
      }
      isDouble ? setRebuy2xPending(false) : setRebuyPending(false)
    },
    [selectedTicket]
  )

  const onCancelClick = useRef(() => {
    table.c?.autoReBuyUserChips(false, false, false)
    hide()
  }).current

  const onModalHide = useRef(() => {
    setRebuyTimerData(null)
    setCountdownTimer(0)
    resetTimer()
    onHide?.()
  }).current

  useEffect(() => {
    if (countdownTimer > 0) {
      if (rebuyTimerData && rebuyTimerData?.time > 0) {
        const animateValue: number = (100 * countdownTimer) / rebuyTimerData?.time
        timerProgressRef.current?.animate(animateValue, 500)
      }
    } else {
      hide()
    }
  }, [countdownTimer, rebuyTimerData])

  useEffect(() => {
    show()
    return resetTimer
  }, [])

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!rebuyTimerData) {
    return <></>
  }
  const isRequestPending = isRebuy2xPending || isRebuyPending
  return (
    <SwipeModal
      isVisible={true}
      tag={'PokerModalRebuy'}
      ref={reBuyRef}
      onModalHide={onModalHide}
      showHeader={false}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SPRING}
      enableSwipe={false}
      animationOffset={-100}
      springConfig={{ mass: 0.45 }}
      contentContainerStyle={styles.Container}
      containerStyle={styles.ModalContainer}
      modalStyle={styles.Modal}
    >
      <View style={styles.Header}>
        <CustomFastText style={styles.Title}>Re-buy</CustomFastText>
        <View style={styles.ProgressContainer}>
          <CircularProgress
            ref={timerProgressRef}
            size={18}
            width={2}
            value={100}
            tintColor={colors.palette.blue06}
            backgroundColor={colors.palette.transparent}
          />
          <View style={styles.ProgressNumberContainer}>
            <CustomFastText style={styles.ProgressNumber} numberOfLines={1}>
              {countdownTimer}
            </CustomFastText>
          </View>
        </View>
      </View>
      <View style={styles.InnerContainer}>
        <View style={styles.BalanceContainer}>
          <CustomFastText style={styles.BalanceText}>Balance:</CustomFastText>
          <CustomFastText style={styles.BalanceAmount}>
            ₹{convertNumberToCommasKLC(rebuyTimerData.balance || 0, false, true, true)}
          </CustomFastText>
        </View>

        <View style={styles.InfoContainer}>
          <CustomFastText style={styles.InfoText}>Re-buy Cost:</CustomFastText>
          <CustomFastText style={styles.InfoAmount}>
            ₹{convertNumberToCommasKLC(rebuyTimerData.reBuyAmount || 0, false, true, true)}
          </CustomFastText>
        </View>
        {rebuyTimerData.isDoubleRebuy
          ? (
            <View style={styles.InfoContainer}>
              <CustomFastText style={styles.InfoText}>Re-buy x2 Cost:</CustomFastText>
              <CustomFastText style={styles.InfoAmount}>
                ₹{convertNumberToCommasKLC(rebuyTimerData.doubleReBuyAmount || 0, false, true, true)}
              </CustomFastText>
            </View>
          )
          : null}
        <View style={styles.InfoContainer}>
          <CustomFastText style={styles.InfoText}>Starting Chips</CustomFastText>
          <CustomFastText style={styles.InfoAmount}>
            {`${convertNumberToCommasKLC(rebuyTimerData.reBuyChips || 0, false, true, true)} (${convertNumberToCommasKLC(Math.floor(rebuyTimerData.reBuyChips / rebuyTimerData.bigBlind) || 0, false, true, true)}`}
            <CustomFastText style={[styles.InfoAmount, styles.InfoAmountBB]}>{'BB'}</CustomFastText>
            {')'}
          </CustomFastText>
        </View>

        <CustomFastText style={styles.SectionTitle}>Select Method</CustomFastText>
        <CustomTouchableOpacity
          style={styles.MethodContainer}
          onPress={() => setSelectedTicket(null)}
        >
          <View style={styles.CashMethodContainer}>
            <View style={styles.CashImageContainer}>
              <CustomImage source={getImage('tournament_money')} style={styles.CashImage} contentFit={'contain'} />
            </View>
            <View>
              <CustomFastText style={styles.MethodText}>Cash</CustomFastText>
              <CustomFastText style={styles.MethodAmount}>
                ₹{convertNumberToCommasKLC(rebuyTimerData.reBuyAmount || 0, false, true, true)}
              </CustomFastText>
            </View>
          </View>
          {!selectedTicket
            ? (
              <CustomFastText style={styles.SelectedRadioButton}>◉</CustomFastText>
            )
            : (
              <CustomFastText style={styles.RadioButton}>○</CustomFastText>
            )}
        </CustomTouchableOpacity>

        {rebuyTimerData?.tickets?.length
          ? (
            <View style={styles.TicketsContainer}>
              <CustomFastText style={styles.TicketTitle}>Tickets ({rebuyTimerData.tickets.length ?? 0} available)</CustomFastText>
              <CustomScrollView>
                {rebuyTimerData.tickets.map((ticket) => (
                  <Fragment key={ticket.id}>
                    <CustomTouchableOpacity
                      key={ticket.id}
                      style={[styles.TicketItem, selectedTicket === ticket.id ? styles.TicketItemSelected : {}]}
                      onPress={() => setSelectedTicket(ticket.id)}
                    >
                      <View style={styles.CashMethodContainer}>
                        <CustomImage source={getImage('tournament_ticket')} style={styles.CashImage} contentFit={'contain'} />
                        <CustomFastText style={styles.TicketText} numberOfLines={1} ellipsizeMode={Device.isIOS ? 'clip' : 'tail'}>{ticket.name}</CustomFastText>
                        <Tooltip
                          skipAndroidStatusBar={true}
                          containerStyle={styles.DropDownContainer}
                          backgroundColor={colors.tooltipColor}
                          overlayColor={colors.palette.transparent}
                          popover={renderToolTip(ticket.description)}
                          closeOnlyOnBackdropPress={true}
                        >
                          <CustomView style={styles.ToolTipIcon}>
                            <Icon name={'info-icon-big'} color={pokerTableLightColors.sideDrawerContentTextColorV2} size={16} />
                          </CustomView>
                        </Tooltip>
                      </View>

                      {selectedTicket === ticket.id && <CustomFastText style={styles.SelectedRadioButton}>◉</CustomFastText>}
                      {selectedTicket !== ticket.id && <CustomFastText style={styles.RadioButton}>○</CustomFastText>}
                    </CustomTouchableOpacity>
                    {selectedTicket === ticket.id && ticket.name.toLowerCase().includes('promotion') ?
                      <PromoTicketWarning />
                      : null}
                  </Fragment>
                ))}
              </CustomScrollView>
            </View>
          )
          : null}

        <View style={styles.ButtonContainer}>
          <CustomTouchableOpacity onPress={onCancelClick} style={styles.CancelButton}>
            <CustomFastText style={styles.ButtonText}>Cancel</CustomFastText>
          </CustomTouchableOpacity>
          {rebuyTimerData.isDoubleRebuy && (
            <CustomTouchableOpacity onPress={() => onSubmitClick(true)} style={styles.RebuyButton} disabled={isRequestPending}>
              {isRebuy2xPending
                ? (
                  <ActivityIndicator size={'small'} color={colors.palette.white} />
                )
                : (
                  <CustomFastText style={styles.ButtonText}>Rebuy 2x</CustomFastText>
                )}
            </CustomTouchableOpacity>
          )}
          <CustomTouchableOpacity onPress={() => onSubmitClick(false)} style={styles.RebuyButton} disabled={isRequestPending}>
            {isRebuyPending
              ? (
                <ActivityIndicator size={'small'} color={colors.palette.white} />
              )
              : (
                <CustomFastText style={styles.ButtonText}>Rebuy</CustomFastText>
              )}
          </CustomTouchableOpacity>
        </View>
      </View>
    </SwipeModal>
  )
})

export const PokerModalRebuyNew = forwardRef((props: PokerModalRebuyProps, ref: Ref<IPokerModalRebuyNewRef>) => {
  const [visible, setVisible] = useState(false)
  const [rebuyData, setRebuyData] = useState<IRebuyTimerData>()
  const rebuyModalRef = useRef<IPokerModalRebuyNewRef>()

  const hide = (): void => {
    rebuyModalRef.current?.hide()
  }

  const onHideModal = (): void => {
    setVisible(false)
    rebuyModalRef.current = undefined
  }

  const show = (data: IRebuyTimerData): void => {
    setRebuyData(data)
    setVisible(true)
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!visible) {
    return null
  }

  return <RebuyNew ref={rebuyModalRef} table={props.table} onHide={onHideModal} rebuyData={rebuyData} />
})

PokerModalRebuyNew.displayName = 'PokerModalRebuy'
