import { SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { ButtonType, CustomImage, CustomPressable, CustomText, Icon, SwipeModal } from '@components'
import { convertNumberToCommasKLC, images, TRACK_EVENTS, trackCustomBranchEvent, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { GameVariants, LOBBY_TYPE, REGISTER_ACTION, TourneyType } from '@constants'
import { TourneyDetailsType } from '../../../../models/home-tourney/tourney-details'

import { makeStyles } from './modal-screen.styles'

export interface ModalScreenRef {
  show: () => void
  hide: () => void
}

export interface ModalScreenProps {
  tourney: TourneyType
  buyIn: number
  isUserRegistered: boolean
  ticketAvailable: boolean
  tourneyCoinType: number
  showPromoBalanceText: boolean
  tourneyDetails: TourneyDetailsType
}

export const HomeTourneyDetailsModal = memo(forwardRef((props: ModalScreenProps, ref: Ref<ModalScreenRef>) => {
  const { tourney, buyIn, isUserRegistered, ticketAvailable, tourneyCoinType, showPromoBalanceText, tourneyDetails } = props
  const store = useStores()
  const modalRef = useRef<SwipeModalRef>(null)

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const authDetails = store.AuthStore
  const { userBalance = 0, userPromoBalance = 0 } = authDetails
  const myBalance = showPromoBalanceText ? (userBalance - userPromoBalance) : userBalance

  const [isLoading, setLoading] = useState<boolean>(false)
  const [buttonDisabled, setButtonDisabled] = useState<boolean>(true)

  let messageToBeDisplayed: string
  let buttonText: string
  let canRegisterOrUnregister: boolean

  if (isUserRegistered) {
    messageToBeDisplayed = 'Are you sure you want to un-register?'
    buttonText = 'UNREGISTER'
    canRegisterOrUnregister = true
  } else if (ticketAvailable) {
    messageToBeDisplayed = 'Are you sure you want to register?'
    buttonText = 'REGISTER'
    canRegisterOrUnregister = true
  } else {
    if (tourneyCoinType === 1) {
      if (userBalance >= buyIn) {
        messageToBeDisplayed = 'Are you sure you want to register?'
        buttonText = 'REGISTER'
        canRegisterOrUnregister = true
      } else {
        messageToBeDisplayed = 'Your balance is insufficient to register'
        buttonText = 'ADD CASH'
        canRegisterOrUnregister = false
      }
    } else {
      messageToBeDisplayed = 'This tournament requires a ticket to register'
      buttonText = 'TICKET UNAVAILABLE'
      canRegisterOrUnregister = false
    }
  }

  const hide = (): void => {
    modalRef.current?.hide()
  }

  const show = (): void => {
    setButtonDisabled(false)
    modalRef.current?.show()
  }

  const register = async (): Promise<void> => {
    setButtonDisabled(true)
    const action = isUserRegistered ? REGISTER_ACTION.UNREGISTER : REGISTER_ACTION.REGISTER
    setLoading(true)
    trackCustomEventFirebase(isUserRegistered ? TRACK_EVENTS.TOURNAMENT_UNREGISTER : TRACK_EVENTS.TOURNAMENT_REGISTER,
      store.AuthStore,
      {
        tournamentId: tourney.tourneyId,
        tournamentName: tourney.tourneyName,
        ticketAvailable,
        buyIn,
        gameType: GameVariants[tourney.gameId] || GameVariants[tourney.gameType],
        listType: LOBBY_TYPE[tourney.lobbyId] || tourney?.listType,
        screenName: store.NavigationState.currentRouteName || '',
        is_late_reg: tourney.status === 4
      }
    )
    const result = await tourneyDetails?.setTourneyRegistration(action, tourney.gameType, authDetails.userNickname)
    if (!isUserRegistered && result?.success) {
      trackCustomBranchEvent(TRACK_EVENTS.TOURNAMENT_REGISTRATION_SUCCESS, store.AuthStore)
    }
    hide()
    setLoading(false)
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <SwipeModal
      tag={'TourneyDetailsModal'}
      ref={modalRef}
      onBackdropPress={hide}
      onModalHide={hide}
      showHeader={false}
      animationOffset={-500}
      containerStyle={styles.Modal}
    >
      <View style={styles.Container}>
        <View style={styles.CloseButtonContainer}>
          <View style={styles.CloseHandleContainer} />
        </View>
        <View style={styles.ModalContainer}>
          <View style={styles.TitleContainer}>
            <CustomText style={styles.TitleText}>{messageToBeDisplayed}</CustomText>
          </View>
          <View style={styles.ContentContainer}>
            <View style={styles.BalanceView}>
              <View style={styles.BuyInContainer}>
                {tourneyCoinType === 1 && !ticketAvailable
                  ? (
                    <View style={styles.BuyInRow}>
                      <CustomImage style={styles.TableRoundButton} source={images.image_games_tournament_entry} />
                      <CustomText style={styles.AmountText}>{convertNumberToCommasKLC(Number(buyIn), true, false, true)}</CustomText>
                    </View>
                  )
                  : (
                    <View style={styles.BuyInRow}>
                      <Icon name={'my-tickets'} size={18} />
                      <CustomText style={styles.AmountText}>Ticket</CustomText>
                    </View>
                  )}
                <CustomText style={styles.StaticTextLeft}>Buy-in</CustomText>
              </View>

              <View style={styles.BalanceContainer}>
                <View style={styles.BalanceRow}>
                  <CustomImage style={styles.TableRoundButton} source={images.image_games_tournament_entry} />
                  <CustomText style={styles.AmountText}>
                    {convertNumberToCommasKLC(Number(myBalance), true, false, true)}
                  </CustomText>
                </View>
                <CustomText style={styles.StaticTextRight}>My Balance</CustomText>
              </View>
            </View>
            {showPromoBalanceText && (
              <CustomText style={styles.BonusNotAllowedText}>{translate('tourney.promoBalanceNotAllowed')}</CustomText>
            )}
            <CustomPressable
              animated={true}
              onPress={canRegisterOrUnregister ? register : hide}
              disabled={isLoading || buttonDisabled}
              style={styles.Button}
              buttonType={ButtonType.LARGE}
            >
              {
                !isLoading
                  ? <CustomText style={styles.ButtonText}>{buttonText}</CustomText>
                  : <ActivityIndicator color={'white'} />
              }
            </CustomPressable>
          </View>
        </View>
      </View>
    </SwipeModal>
  )
})
)
