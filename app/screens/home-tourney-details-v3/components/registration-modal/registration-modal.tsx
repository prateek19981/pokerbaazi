import { getImage } from '@assets'
import {
  DEFAULT_BLIND_LEVEL,
  DEFAULT_DYNAMIC_DATA,
  IBlindStructureData,
  IDynamicLobbyData,
  ITicketsData,
  IUserTourneyStatus,
  ITourneySubscriptionData
} from '@baazi-games/connector-services'
import { SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import {
  CustomFastText,
  CustomImage,
  CustomImageBackground,
  CustomScrollView,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  ModalAnimation,
  ModalType, onPressInfo,
  SwipeModal,
  createLazyLoadedModal,
  ILazyLoadedModalChildProps,
  PromoTicketWarning
} from '@components'
import { COIN_TYPE, GAME_ID, GameVariants, REGISTER_ACTION, TOURNEY_DETAILS_STATUS, TOURNEY_LIST_STATUS } from '@constants'
import { useStores } from '@models'
import { Logger, TOURNAMENT_TYPE_MAP } from '@services'
import { colors, pokerTableLightColors } from '@theme'
import { translate } from '@translate'
import { convertNumberToCommasKLC, Device, TRACK_EVENTS, trackCustomBranchEvent, trackCustomEventFirebase } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { forwardRef, Fragment, JSX, PropsWithChildren, useEffect, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'
import { styles } from './registration-modal.styles'
import { RegistrationMessage } from './registartion-message'

export interface TourneyRegistrationModalRef {
  show: () => void
  hide: () => void
}

export interface TourneyRegistrationModalProps extends ILazyLoadedModalChildProps {
  tourneyDetails: TTourneyDetailsV2Type
}

interface TourneyRegistrationProps extends TourneyRegistrationModalProps {
  hide: () => void
  visible: boolean
}

enum CHIP_NAME {
  CASH = 'Cash',
  TICKET = 'Ticket'
}

const ContainerComponent = (props: PropsWithChildren<{ isDiscounted: boolean; warningMsg: string }>): JSX.Element => {
  if (props.isDiscounted) {
    return (
      <>
        <CustomImageBackground source={getImage('buy_chips_price_bg_light')} resizeMode={'stretch'} style={styles.BuyInPriceContainer}>
          <CustomImage style={styles.DiscountChipImage} source={getImage('aic_rebuy_chip_pattern')} resizeMode="stretch" />
          {props.children}
        </CustomImageBackground>
        <CustomView style={[styles.AlertContainer, styles.ErrorAlert]}>
          <CustomView style={styles.WarningContainer}>
            <CustomImage source={getImage('image_orange_warning')} style={styles.WarningSign} />
          </CustomView>
          <CustomView style={styles.WarnMsgContainer}>
            <CustomFastText style={styles.AlertText}>{props.warningMsg}</CustomFastText>
          </CustomView>
        </CustomView>
      </>
    )
  } else {
    return <View style={styles.InfoContainer}>{props.children}</View>
  }
}

const TourneyRegistration = observer(forwardRef<SwipeModalRef, TourneyRegistrationProps>((props, ref): JSX.Element => {
  const { tourneyDetails, hide, onModalUnmount } = props
  const [regInlineError, setRegInlineError] = useState({
    show: false,
    message: ''
  })

  const onModalHide = useRef(() => {
    setRegInlineError({ show: false, message: '' })
    hide && hide()
  }).current

  const tourneyTickets: ITicketsData[] | undefined = tourneyDetails?.tourneyTickets
    ? (tourneyDetails.tourneyTickets as ITicketsData[])
    : undefined

  const dynamicLobbyData: IDynamicLobbyData = tourneyDetails?.dynamicLobbyData
    ? (tourneyDetails.dynamicLobbyData as IDynamicLobbyData)
    : DEFAULT_DYNAMIC_DATA

  const userTournamentStatusData: IUserTourneyStatus = tourneyDetails?.userTourneyStatusData
    ? (tourneyDetails.userTourneyStatusData as IUserTourneyStatus)
    : ({} as unknown as IUserTourneyStatus)

  const {
    userTournamentStatus: serverUserTournamentStatus = TOURNEY_DETAILS_STATUS.REGISTER,
    isUserRegistered = false,
    isAicDiscountApplicable = false
  } = userTournamentStatusData
  const userTournamentStatus = useRef(serverUserTournamentStatus).current
  const {
    currentBlindLevel = DEFAULT_BLIND_LEVEL,
    startingStack = 0,
    registerCoinTypes = [],
    tournamentName = '',
    tournamentId = 0,
    isPromoBalanceAllowed = true,
    gameId = GAME_ID.HOLD_EM,
    tournamentStatus,
    totalBuyin = 0,
    tournamentTypeId
  } = dynamicLobbyData

  const discountData: ITourneySubscriptionData = tourneyDetails?.discountData ? tourneyDetails.discountData as ITourneySubscriptionData : ({} as unknown as ITourneySubscriptionData)
  const { subscribedMemberBuyin, isSubscriptionEnabled, isDiscountAvailed: discountAlreadyAvailed } = discountData

  const canUserRegister = [TOURNEY_DETAILS_STATUS.REGISTER, TOURNEY_DETAILS_STATUS.LATE_REG, TOURNEY_DETAILS_STATUS.BUY_CHIPS].includes(
    userTournamentStatus
  )
  const showPromoBalanceText = canUserRegister && !isPromoBalanceAllowed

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
  const ticketOnlyTournament = registerCoinTypes?.length === 1 && registerCoinTypes[0] === COIN_TYPE.TICKET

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
    Logger.error('HomeTourneyDetailsV2::TourneyRegistration::buttonText - error', JSON.stringify(dynamicLobbyData))
    buttonText = ''
    canRegisterOrUnregister = false
  }

  const { discountAvailedJoinMsg, discountAvailedMsg, discountExcludeMsg, refundInfo } = store?.AppStaticConfigStore?.aicConfig?.tourney || {}
  const isAICEnabledForTourney = store.AppStaticConfigStore?.aicConfig?.tourney?.enabled
  const isAICMember = store.AICStore?.aicMemberData?.aicActiveMember
  const showAicWarning = isAICEnabledForTourney && isAICMember && isSubscriptionEnabled
  const isDiscounted = isAICEnabledForTourney && isAICMember && isSubscriptionEnabled && isAicDiscountApplicable
  const isDiscountAvailed = isAICEnabledForTourney && isAICMember && discountAlreadyAvailed
  const showRegisterWarning = regInlineError.show || (!isAicDiscountApplicable && showAicWarning)

  const finalBuyin = isDiscounted && !isDiscountAvailed ? subscribedMemberBuyin : totalBuyin
  const isPSLTourney = tournamentTypeId === TOURNAMENT_TYPE_MAP.PSL_FREEZEOUT
  const pslTotalTickets = store.PSLStore.userTickets?.total ?? 0
  const pslAvailableTickets = store.PSLStore.userTickets?.unused ?? 0
  const pslBalance = `${pslAvailableTickets ?? 0}/${pslTotalTickets} Tickets`
  const balanceText = isPSLTourney ? pslBalance : `₹${convertNumberToCommasKLC(myBalance || 0, false, true, true)}`
  const buyInText = isPSLTourney ? 'Tickets' : `₹${convertNumberToCommasKLC(totalBuyin || 0, false, true, true)}`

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
      store.AuthStore.userTypeInfo,
      {
        tournamentId,
        tournamentName,
        ticketAvailable: !!tourneyTickets?.length,
        finalBuyin,
        gameType: GameVariants[gameId],
        screenName: store.NavigationState.currentRouteName || '',
        is_late_reg: tournamentStatus === TOURNEY_LIST_STATUS.LATE_REG
      }
    )
    try {
      const result = await tourneyDetails?.setTourneyRegistration(action, selectedTicket, finalBuyin)
      await store.AuthStore.getUserBalance()
      isPSLTourney && await store.PSLStore.getPSLData()
      setRegisterReqPending(false)
      if (!isUserRegistered && result?.success) {
        trackCustomBranchEvent(TRACK_EVENTS.TOURNAMENT_REGISTRATION_SUCCESS)
      }
      if (!isUserRegistered && result?.errorcode === 6001) {
        setRegInlineError({ show: true, message: result.message })
        tourneyDetails.processTourneySubscriptionData({ ...discountData, isSubscriptionEnabled: false })
        return
      }
    } catch (error) {
      Logger.error('HomeTourneyDetailsV2::TourneyRegistration - error', JSON.stringify(error))
    } finally {
      onModalHide()
    }
  }

  const showTicketDescription = (name: string, description: string): void => {

    const DescriptionModal = (): JSX.Element | null => (
      <View style={styles.TourneyDescriptionContainer}>
        <CustomFastText style={styles.TourneyNameText}>{name}</CustomFastText>
        <CustomFastText style={styles.TourneyDescriptionText}>{description}</CustomFastText>
      </View>
    )

    onPressInfo(DescriptionModal, false, 'Ticket Information')
  }

  useEffect(() => {
    tourneyDetails?.getTourneyTickets?.()
  }, [])

  useEffect(() => {
    if (tourneyTickets?.length) {
      setSelectedMethod(CHIP_NAME.TICKET)
      setSelectedTicket(tourneyTickets[0].id)
    }
  }, [tourneyTickets])

  return (
    <SwipeModal
      isVisible
      ref={ref}
      onModalHide={onModalUnmount}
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
          <CustomFastText style={styles.BalanceAmount}>{balanceText}</CustomFastText>
        </View>

        {showRegisterWarning && <RegistrationMessage message={regInlineError.show ? regInlineError.message : (isDiscountAvailed ? discountAvailedMsg : discountExcludeMsg) } buyIn={totalBuyin} discountedBuyin={totalBuyin} joinMessage={discountAvailedJoinMsg} />}
        {!showRegisterWarning && <ContainerComponent isDiscounted={showAicWarning} warningMsg={canRegister ? discountExcludeMsg : refundInfo}>
          <CustomFastText style={styles.InfoText}>Buy-In</CustomFastText>
          <CustomView style={styles.buyinRightContainer}>
            {isDiscounted && <CustomImage source={getImage('aic_member_icon')} style={styles.MemberIcon} resizeMode={'contain'} />}
            { isDiscounted && (subscribedMemberBuyin !== totalBuyin) ?
              <>
                <CustomFastText style={styles.originalAmount}>{`₹${convertNumberToCommasKLC(totalBuyin, true, false, true)}`} </CustomFastText>
                <CustomFastText style={styles.InfoAmount}>₹{convertNumberToCommasKLC(subscribedMemberBuyin || 0, false, true, true)}</CustomFastText>
              </>
              :
              <CustomFastText style={styles.InfoAmount}>{buyInText}</CustomFastText>
            }
          </CustomView>
        </ContainerComponent>}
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
                style={[styles.MethodContainer, selectedMethod === CHIP_NAME.CASH ? styles.MethodContainerSelected : {}]}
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
                    <CustomFastText style={styles.MethodAmount}>₹{convertNumberToCommasKLC(finalBuyin || 0, false, true, true)}</CustomFastText>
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
              {selectedMethod === CHIP_NAME.CASH && finalBuyin !== totalBuyin ? <PromoTicketWarning /> : null}
            </>
          )
          : null}
        {!!tourneyTickets?.length && canRegister
          ? (
            <View style={styles.TicketsContainer}>
              <CustomFastText style={styles.TicketTitle}>{`Tickets (${tourneyTickets.length} available)`}</CustomFastText>
              <CustomScrollView>
                {tourneyTickets.map((ticket: ITicketsData) => (
                  <Fragment key={ticket.id}>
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
                        <CustomTouchableOpacity onPress={() => showTicketDescription(ticket.name, ticket.description)}>
                          <Icon name={'info-icon-big'} color={pokerTableLightColors.sideDrawerContentTextColorV2} size={16} />
                        </CustomTouchableOpacity>
                      </View>

                      {selectedTicket === ticket.id && <CustomFastText style={styles.SelectedRadioButton}>⦿</CustomFastText>}
                      {selectedTicket !== ticket.id && <CustomFastText style={styles.RadioButton}>○</CustomFastText>}
                    </CustomTouchableOpacity>
                    {selectedTicket === ticket.id && ticket.isPromotional ? <PromoTicketWarning customMessage={isPSLTourney ?  ticket?.description : undefined} /> : null}
                  </Fragment>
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
}))

export const TourneyRegistrationModal = createLazyLoadedModal<TourneyRegistrationModalProps, TourneyRegistrationModalRef>(TourneyRegistration)
