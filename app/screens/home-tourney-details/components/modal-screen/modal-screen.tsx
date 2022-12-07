import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { ButtonType, CustomImage, CustomPressable, CustomText, SwipeModal } from '@components'
import {
  convertNumberToCommasKLC,
  images,
  TRACK_EVENTS,
  trackCustomBranchEvent,
  trackCustomEventFirebase,
  trackEventCleverTap,
} from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import { translate } from '@translate'
import { GameVariants, LOBBY_TYPE, TourneyType } from '@constants'

import { makeStyles } from './modal-screen.styles'

export interface ModalScreenProps {
  tourney: TourneyType
  buyIn: number
  isUserRegistered: boolean
  ticketAvailable: boolean
  tourneyCoinType: number
  showPromoBalanceText: boolean
}

export const HomeTourneyDetailsModal = memo(forwardRef((props: ModalScreenProps, ref) => {
  const { tourney, buyIn, isUserRegistered, ticketAvailable, tourneyCoinType, showPromoBalanceText } = props
  const store = useStores()
  const modalRef = useRef(null)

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

  const hide = () => {
    modalRef.current?.hide()
  }

  const show = () => {
    setButtonDisabled(false)
    modalRef.current?.show()
  }

  const register = async () => {
    setButtonDisabled(true)
    const action = isUserRegistered ? 'UNREGISTER' : 'REGISTER'
    setLoading(true)
    trackCustomEventFirebase(isUserRegistered ? TRACK_EVENTS.TOURNAMENT_UNREGISTER : TRACK_EVENTS.TOURNAMENT_REGISTER,
      store.AuthStore,
      {
        tournamentId: tourney.tourneyId,
        tournamentName: tourney.tourneyName,
        ticketAvailable,
        buyIn,
        gameType: GameVariants[tourney.gameId],
        listType: LOBBY_TYPE[tourney.lobbyId],
        screenName: store.NavigationState.currentRouteName || "",
        is_late_reg: tourney.status === 4
      },
    )
    const result = await store.HomeTourneysDetails.setTourneyRegistration(action, tourney.tourneyId, tourney.serverId, tourney.gameType, tourney.serverUrl, authDetails.userNickname)
    if (!isUserRegistered && result?.success && result?.data?.isUserRegistered) {
      trackEventCleverTap(TRACK_EVENTS.TOURNAMENT_REGISTRATION_SUCCESS, store.AuthStore, {}, true)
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
                      <CustomImage style={styles.TableRoundButton} source={images['image_buy_in']} />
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
                  <CustomImage style={styles.TableRoundButton} source={images['image_buy_in']} />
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
