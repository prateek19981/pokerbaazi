import { Logger } from '@services'
import React, { forwardRef, JSX, Ref, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import {
  CustomImage,
  SwipeModal,
  ModalType,
  ModalAnimation,
  CustomFastText,
  CustomTouchableOpacity,
  CustomScrollView,
  CustomView,
  Tooltip,
  Icon
} from '@components'
import { convertNumberToCommasKLC, Device, TRACK_EVENTS, trackCustomBranchEvent, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { GameVariants, LOBBY_TYPE, REGISTER_ACTION, TOURNEY_DETAILS_STATUS } from '@constants'
import { TourneyDetailsType } from '../../../../models/home-tourney-v2'
import { styles } from './registration-modal.styles'
import { getImage } from '@assets'
import { colors, pokerTableLightColors } from '@theme'
import { ITicketsData } from '@baazi-games/connector-services/connector-sfs/constants'

export interface TourneyRegistrationModalRef {
  show: () => void
  hide: () => void
}

export interface TourneyRegistrationModalProps {
  tourney: TourneyType
  buyIn: number
  isUserRegistered: boolean
  ticketAvailable: boolean
  tourneyCoinType: number
  showPromoBalanceText: boolean
  tourneyDetails: TourneyDetailsType
  userBustOut: boolean
}

interface TourneyRegistrationProps extends TourneyRegistrationModalProps {
  onHide: () => void
  visible: boolean
}

enum CHIP_NAME {
  CASH = 'Cash',
  TICKET = 'Ticket'
}

const renderToolTip = (description: string): JSX.Element => (
  <CustomView style={styles.ToolTipContentContainer} hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}>
    <CustomFastText style={styles.ToolTipContent}>{description}</CustomFastText>
  </CustomView>
)

const TourneyRegistration = (props: TourneyRegistrationProps): JSX.Element => {
  const { tourney, buyIn, isUserRegistered, ticketAvailable, tourneyCoinType, showPromoBalanceText, tourneyDetails, onHide, visible } = props
  const store = useStores()

  const authDetails = store.AuthStore
  const { userBalance = 0, userPromoBalance = 0 } = authDetails
  const myBalance = showPromoBalanceText ? userBalance - userPromoBalance : userBalance

  const [selectedMethod, setSelectedMethod] = useState<CHIP_NAME>(CHIP_NAME.CASH)
  const [selectedTicket, setSelectedTicket] = useState<number|null>(null)
  const [registerReqPending, setRegisterReqPending] = useState<boolean>(false)

  let buttonText: string
  let canRegisterOrUnregister: boolean
  let canRegister: boolean = false

  const ngeTourneyStatus: TOURNEY_DETAILS_STATUS = tourneyDetails?.tourneyStatus || TOURNEY_DETAILS_STATUS.REGISTER

  if (tourney.isNGE) {
    if ([TOURNEY_DETAILS_STATUS.REGISTER, TOURNEY_DETAILS_STATUS.LATE_REG].includes(ngeTourneyStatus)) {
      buttonText = 'Register'
      canRegisterOrUnregister = true
      canRegister = true
    } else if (ngeTourneyStatus === TOURNEY_DETAILS_STATUS.UNREGISTER) {
      buttonText = 'Unregister'
      canRegisterOrUnregister = true
    } else if (ngeTourneyStatus === TOURNEY_DETAILS_STATUS.BUY_CHIPS) {
      buttonText = 'Add Cash'
      canRegisterOrUnregister = false
    } else {
      // Should never reach here for NGE Tourneys
      Logger.error('HomeTourneyDetails::TourneyRegistration::buttonText - error', JSON.stringify(tourneyDetails))
      buttonText = ''
      canRegisterOrUnregister = false
    }
  } else {
    if (isUserRegistered) {
      buttonText = 'Unregister'
      canRegisterOrUnregister = true
    } else if (ticketAvailable) {
      buttonText = 'Register'
      canRegisterOrUnregister = true
      canRegister = true
    } else {
      if (tourneyCoinType === 1) {
        if (userBalance >= buyIn) {
          buttonText = 'Register'
          canRegisterOrUnregister = true
          canRegister = true
        } else {
          buttonText = 'Add Cash'
          canRegisterOrUnregister = false
        }
      } else {
        buttonText = 'TICKET UNAVAILABLE'
        canRegisterOrUnregister = false
      }
    }
  }

  const register = async (): Promise<void> => {
    let action: REGISTER_ACTION
    if (tourney.isNGE) {
      if ([TOURNEY_DETAILS_STATUS.REGISTER, TOURNEY_DETAILS_STATUS.LATE_REG].includes(ngeTourneyStatus)) {
        action = REGISTER_ACTION.REGISTER
      } else if (ngeTourneyStatus === TOURNEY_DETAILS_STATUS.UNREGISTER) {
        action = REGISTER_ACTION.UNREGISTER
      } else {
        // Should never reach here for NGE
        Logger.error('HomeTourneyDetails::TourneyRegistration::register - error', JSON.stringify(tourneyDetails))
        action = REGISTER_ACTION.REGISTER
      }
    } else {
      action = isUserRegistered ? REGISTER_ACTION.UNREGISTER : REGISTER_ACTION.REGISTER
    }

    setRegisterReqPending(true)
    trackCustomEventFirebase(
      action === REGISTER_ACTION.UNREGISTER ? TRACK_EVENTS.TOURNAMENT_UNREGISTER : TRACK_EVENTS.TOURNAMENT_REGISTER,
      store.AuthStore,
      {
        tournamentId: tourney.tourneyId,
        tournamentName: tourney.tourneyName,
        ticketAvailable,
        buyIn,
        gameType: GameVariants[tourney.gameId] || GameVariants[tourney.gameType],
        listType: LOBBY_TYPE[tourney.lobbyId] || tourney?.listType || '',
        screenName: store.NavigationState.currentRouteName || '',
        is_late_reg: tourney.status === 4
      }
    )
    const result = await tourneyDetails?.setTourneyRegistration(action, tourney.gameType, authDetails.userNickname, selectedTicket)
    if (!isUserRegistered && result?.success) {
      trackCustomBranchEvent(TRACK_EVENTS.TOURNAMENT_REGISTRATION_SUCCESS, store.AuthStore)
    }
    onHide()
    await store.AuthStore.getUserBalance()
    setRegisterReqPending(false)
  }

  useEffect(() => {
    if (visible && tourneyDetails.tickets?.length > 0) {
      setSelectedMethod(CHIP_NAME.TICKET)
      setSelectedTicket(tourneyDetails.tickets[0].id)
    }
  }, [visible])

  return (
    <SwipeModal
      isVisible={visible}
      tag={'PokerModalRebuy'}
      onBackdropPress={onHide}
      onModalHide={onHide}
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
        <CustomFastText style={styles.Title}>Tournament Registration</CustomFastText>
      </View>
      <CustomView style={styles.InnerContainer}>
        <View style={styles.BalanceContainer}>
          <CustomFastText style={styles.BalanceText}>Balance:</CustomFastText>
          <CustomFastText style={styles.BalanceAmount}>₹{convertNumberToCommasKLC(myBalance || 0, false, true, true)}</CustomFastText>
        </View>

        <View style={styles.InfoContainer}>
          <CustomFastText style={styles.InfoText}>Buy-In</CustomFastText>
          <CustomFastText style={styles.InfoAmount}>₹{convertNumberToCommasKLC(buyIn || 0, false, true, true)}</CustomFastText>
        </View>
        {canRegister && tourneyDetails?.startingStake && tourneyDetails?.bigBlind
          ? (
            <View style={styles.InfoContainer}>
              <CustomFastText style={styles.InfoText}>Starting Chips</CustomFastText>
              <CustomFastText style={styles.InfoAmount}>
                {`${convertNumberToCommasKLC(tourneyDetails?.startingStake || 0, false, true, true)} (${convertNumberToCommasKLC(Math.round(tourneyDetails?.startingStake / tourneyDetails?.bigBlind) || 0, false, true, true)}`}
                <CustomFastText style={[styles.InfoAmount, styles.InfoAmountBB]}>{'BB'}</CustomFastText>
                {')'}
              </CustomFastText>
            </View>
          )
          : null}

        {canRegister && (!ticketAvailable || tourney.isNGE) &&
        <>
          <CustomFastText style={styles.SectionTitle}>Select Method</CustomFastText>
          <CustomTouchableOpacity
            style={styles.MethodContainer}
            onPress={() => {
              setSelectedTicket(null)
              setSelectedMethod(CHIP_NAME.CASH)
            }}
          >
            <View style={styles.CashMethodContainer}>
              <View style={styles.CashImageContainer}>
                <CustomImage source={getImage('tournament_money')} style={styles.CashImage} contentFit={'contain'} />
              </View>
              <View>
                <CustomFastText style={styles.MethodText}>Cash</CustomFastText>
                <CustomFastText style={styles.MethodAmount}>₹{convertNumberToCommasKLC(buyIn || 0, false, true, true)}</CustomFastText>
              </View>
            </View>
            {selectedMethod === CHIP_NAME.CASH
              ? (
                <CustomFastText style={styles.SelectedRadioButton}>⦿</CustomFastText>
              )
              : (
                <CustomFastText style={styles.RadioButton}>○</CustomFastText>
              )}
          </CustomTouchableOpacity>
        </>
        }
        {ticketAvailable && !tourney.isNGE && <CustomFastText style={styles.TicketTitle}>Ticket available</CustomFastText>}
        {tourney.isNGE && tourneyDetails.tickets?.length && canRegister
          ? (
            <View style={styles.TicketsContainer}>
              <CustomFastText style={styles.TicketTitle}>Tickets ({tourneyDetails.tickets.length} available)</CustomFastText>
              <CustomScrollView>
                {tourneyDetails.tickets.map((ticket: ITicketsData) => (
                  <CustomTouchableOpacity
                    key={ticket.id}
                    style={[styles.TicketItem, selectedTicket === ticket.id ? styles.TicketItemSelected : {}]}
                    onPress={() => {
                      setSelectedMethod(CHIP_NAME.TICKET)
                      setSelectedTicket(ticket.id)
                    }}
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

                    {selectedTicket === ticket.id && <CustomFastText style={styles.SelectedRadioButton}>⦿</CustomFastText>}
                    {selectedTicket !== ticket.id && <CustomFastText style={styles.RadioButton}>○</CustomFastText>}
                  </CustomTouchableOpacity>
                ))}
              </CustomScrollView>
            </View>
          )
          : null}
        {showPromoBalanceText && (
          <CustomFastText style={styles.BonusNotAllowedText}>{translate('tourney.promoBalanceNotAllowed')}</CustomFastText>
        )}
        <View style={styles.ButtonContainer}>
          <CustomTouchableOpacity onPress={onHide} style={styles.CancelButton} disabled={registerReqPending}>
            <CustomFastText style={[styles.buttonText, styles.buttonTextCancel]}>Cancel</CustomFastText>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity onPress={canRegisterOrUnregister ? register : onHide} style={styles.RegisterButton} disabled={registerReqPending}>
            {registerReqPending
              ? (
                <ActivityIndicator size={'small'} color={colors.palette.white} />
              )
              : (
                <CustomFastText style={styles.buttonText}>{buttonText}</CustomFastText>
              )}
          </CustomTouchableOpacity>
        </View>
      </CustomView>
    </SwipeModal>
  )
}

export const TourneyRegistrationModal = forwardRef((props: TourneyRegistrationModalProps, ref: Ref<TourneyRegistrationModalRef>) => {
  const [visible, setVisible] = useState(false)
  const [isUserRegistered, setIsUserRegistered] = useState(false)

  const hide = useRef((): void => {
    setVisible(false)
  }).current

  const show = (): void => {
    setIsUserRegistered(props.isUserRegistered)
    setVisible(true)
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  return <TourneyRegistration {...props} onHide={hide} isUserRegistered={isUserRegistered} visible={visible} />
})
