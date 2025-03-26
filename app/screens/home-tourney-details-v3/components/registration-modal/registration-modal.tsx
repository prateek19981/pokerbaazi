import { getImage } from '@assets'
import {
  DEFAULT_BLIND_LEVEL,
  DEFAULT_DYNAMIC_DATA,
  IBlindStructureData,
  IDynamicLobbyData,
  ITicketsData,
  ITourneyDetails,
  IUserTourneyStatus
} from '@baazi-games/connector-services'
import { SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import {
  CustomFastText,
  CustomImage,
  CustomScrollView,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  ModalAnimation,
  ModalType,
  SwipeModal,
  Tooltip
} from '@components'
import { COIN_TYPE, GameVariants, LOBBY_TYPE, REGISTER_ACTION, TOURNEY_DETAILS_STATUS } from '@constants'
import { useStores } from '@models'
import { Logger } from '@services'
import { colors, pokerTableLightColors } from '@theme'
import { translate } from '@translate'
import { convertNumberToCommasKLC, Device, TRACK_EVENTS, trackCustomBranchEvent, trackCustomEventFirebase } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { forwardRef, JSX, Ref, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'
import { styles } from './registration-modal.styles'

export interface TourneyRegistrationModalRef {
  show: () => void
  hide: () => void
}

export interface TourneyRegistrationModalProps {
  tourney: TourneyType
  buyIn: number
  isUserRegistered: boolean
  ticketAvailable: boolean
  showPromoBalanceText: boolean
  tourneyDetails: TTourneyDetailsV2Type
  userBustOut: boolean
}

interface TourneyRegistrationProps extends TourneyRegistrationModalProps {
  onModalHide: () => void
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

const TourneyRegistration = observer((props: TourneyRegistrationProps): JSX.Element => {
  const { tourney, showPromoBalanceText, tourneyDetails, onModalHide, visible } = props

  const tourneyRegistrationModalRef = useRef<SwipeModalRef>(null)

  const tournamentDetails: ITourneyDetails = tourneyDetails?.tournamentDetails
    ? (tourneyDetails.tournamentDetails as ITourneyDetails)
    : ({} as unknown as ITourneyDetails)

  const dynamicLobbyData: IDynamicLobbyData = tourneyDetails?.dynamicLobbyData
    ? (tourneyDetails.dynamicLobbyData as IDynamicLobbyData)
    : DEFAULT_DYNAMIC_DATA

  const userTournamentStatusData: IUserTourneyStatus = tourneyDetails?.userTourneyStatusData
    ? (tourneyDetails.userTourneyStatusData as IUserTourneyStatus)
    : ({} as unknown as IUserTourneyStatus)

  const {
    userTournamentStatus = TOURNEY_DETAILS_STATUS.REGISTER,
    isUserRegistered = false
  } = userTournamentStatusData

  const { currentBlindLevel = DEFAULT_BLIND_LEVEL } = dynamicLobbyData

  const {
    startingStack = 0,
    ticketAvailable = false,
    buyIn = 0,
    tickets = []
  } = tournamentDetails

  const stakeDetails: IBlindStructureData[] = useMemo(
    () => (tourneyDetails?.stakeDetails || []) as IBlindStructureData[],
    [tourneyDetails?.stakeDetails]
  )
  const currentBigBlind: number = useMemo((): number => {
    if (currentBlindLevel?.bigBlind) {
      return currentBlindLevel?.bigBlind
    }
    return stakeDetails[0]?.bigBlind || 0
  }, [currentBlindLevel?.bigBlind, stakeDetails])

  const store = useStores()

  const authDetails = store.AuthStore
  const { userBalance = 0, userPromoBalance = 0 } = authDetails
  const myBalance = showPromoBalanceText ? userBalance - userPromoBalance : userBalance
  const ticketOnlyTournament = tournamentDetails?.tourneyCoinType === COIN_TYPE.TICKET

  const [selectedMethod, setSelectedMethod] = useState<CHIP_NAME>(CHIP_NAME.CASH)
  const [selectedTicket, setSelectedTicket] = useState<number | undefined>(undefined)
  const [registerReqPending, setRegisterReqPending] = useState<boolean>(false)

  let buttonText: string
  let canRegisterOrUnregister: boolean
  let canRegister: boolean = false

  if ([TOURNEY_DETAILS_STATUS.REGISTER, TOURNEY_DETAILS_STATUS.LATE_REG].includes(userTournamentStatus)) {
    buttonText = 'Register'
    canRegisterOrUnregister = true
    canRegister = true
  } else if (userTournamentStatus === TOURNEY_DETAILS_STATUS.UNREGISTER) {
    buttonText = 'Unregister'
    canRegisterOrUnregister = true
  } else if (userTournamentStatus === TOURNEY_DETAILS_STATUS.BUY_CHIPS) {
    buttonText = 'Add Cash'
    canRegisterOrUnregister = false
  } else {
    // Should never reach here for NGE Tourneys
    Logger.error('HomeTourneyDetailsV2::TourneyRegistration::buttonText - error', JSON.stringify(tournamentDetails))
    buttonText = ''
    canRegisterOrUnregister = false
  }

  const register = async (): Promise<void> => {
    let action: REGISTER_ACTION
    if ([TOURNEY_DETAILS_STATUS.REGISTER, TOURNEY_DETAILS_STATUS.LATE_REG].includes(userTournamentStatus)) {
      action = REGISTER_ACTION.REGISTER
    } else if (userTournamentStatus === TOURNEY_DETAILS_STATUS.UNREGISTER) {
      action = REGISTER_ACTION.UNREGISTER
    } else {
      // Should never reach here for NGE
      Logger.error('HomeTourneyDetailsV2::TourneyRegistration::register - error', JSON.stringify(tourneyDetails))
      action = REGISTER_ACTION.REGISTER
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
    const result = await tourneyDetails?.setTourneyRegistration(action, selectedTicket)
    if (!isUserRegistered && result?.success) {
      trackCustomBranchEvent(TRACK_EVENTS.TOURNAMENT_REGISTRATION_SUCCESS, store.AuthStore)
    }
    onModalHide()
    setRegisterReqPending(false)
  }

  useEffect(() => {
    if (visible && tournamentDetails.tickets?.length > 0) {
      setSelectedMethod(CHIP_NAME.TICKET)
      setSelectedTicket(tournamentDetails.tickets[0].id)
    }
  }, [visible])

  return (
    <SwipeModal
      isVisible={visible}
      ref={tourneyRegistrationModalRef}
      tag={'TourneyRegistrationModalV2'}
      onBackdropPress={onModalHide}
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
          <CustomFastText style={styles.InfoAmount}>{ticketOnlyTournament ? 'Ticket' : `₹${convertNumberToCommasKLC(buyIn || 0, false, true, true)}`}</CustomFastText>
        </View>
        {canRegister && startingStack && currentBigBlind
          ? (
            <View style={styles.InfoContainer}>
              <CustomFastText style={styles.InfoText}>Starting Chips</CustomFastText>
              <CustomFastText style={styles.InfoAmount}>
                {`${convertNumberToCommasKLC(startingStack || 0, false, true, true)} (${convertNumberToCommasKLC(Math.round(startingStack / currentBigBlind) || 0, false, true, true)}`}
                <CustomFastText style={[styles.InfoAmount, styles.InfoAmountBB]}>{'BB'}</CustomFastText>
                {')'}
              </CustomFastText>
            </View>
          )
          : null}

        {canRegister && !ticketOnlyTournament
          ? (
            <>
              <CustomFastText style={styles.SectionTitle}>Select Method</CustomFastText>
              <CustomTouchableOpacity
                style={styles.MethodContainer}
                onPress={() => {
                  setSelectedTicket(undefined)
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
          )
          : null}
        {tickets?.length && canRegister
          ? (
            <View style={styles.TicketsContainer}>
              <CustomFastText style={styles.TicketTitle}>{`Tickets (${tickets.length} available)`}</CustomFastText>
              <CustomScrollView>
                {tickets.map((ticket: ITicketsData) => (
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
                      <CustomFastText style={styles.TicketText} numberOfLines={1} ellipsizeMode={Device.isIOS ? 'clip' : 'tail'}>
                        {ticket.name}
                      </CustomFastText>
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
        {showPromoBalanceText && !ticketOnlyTournament && (
          <CustomFastText style={styles.BonusNotAllowedText}>{translate('tourney.promoBalanceNotAllowed')}</CustomFastText>
        )}
        <View style={styles.ButtonContainer}>
          <CustomTouchableOpacity onPress={onModalHide} style={styles.CancelButton} disabled={registerReqPending}>
            <CustomFastText style={[styles.buttonText, styles.buttonTextCancel]}>Cancel</CustomFastText>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity
            onPress={canRegisterOrUnregister ? register : onModalHide}
            style={styles.RegisterButton}
            disabled={registerReqPending}
          >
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
})

export const TourneyRegistrationModal = forwardRef((props: TourneyRegistrationModalProps, ref: Ref<TourneyRegistrationModalRef>) => {
  const [visible, setVisible] = useState(false)
  const [isUserRegistered, setIsUserRegistered] = useState(false)

  const hide = useRef((): void => {
    setVisible(false)
  }).current

  const show = useCallback((): void => {
    setIsUserRegistered(props.isUserRegistered)
    setVisible(true)
  }, [props.isUserRegistered])

  useImperativeHandle(ref, () => ({ show, hide }))

  return <TourneyRegistration {...props} visible={visible} onModalHide={hide} isUserRegistered={isUserRegistered} />
})
