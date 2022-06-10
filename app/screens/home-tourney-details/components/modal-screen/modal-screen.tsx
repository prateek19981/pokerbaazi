import React, { memo, useState, forwardRef, useRef, useImperativeHandle } from 'react'
import { ActivityIndicator, Text, View } from 'react-native'

import { CustomImage, SwipeModal } from '@components'
import { convertNumberToCommasKLC, images, TRACK_EVENTS, trackCustomEvent, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'

import { makeStyles } from './modal-screen.styles'
import { translate } from '@translate'
import { CustomTouchableOpacity } from '../../../../components/custom-touchable-opacity'
import { TourneyType } from '@constants'

export interface ModalScreenProps {
  tourney: TourneyType
  buyIn: number
  isUserRegistered: boolean
  setTourneyRegistration: (action, tourneyId, serverId, gameType, serverUrl, userName) => Promise<void>
  ticketAvailable: boolean
  tourneyCoinType: number
  showPromoBalanceText: boolean
}

export const HomeTourneyDetailsModal = memo(forwardRef((props: ModalScreenProps, ref) => {
  const {
    tourney,
    buyIn,
    isUserRegistered,
    setTourneyRegistration,
    ticketAvailable,
    tourneyCoinType,
    showPromoBalanceText,
  } = props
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
    trackCustomEvent(isUserRegistered ? TRACK_EVENTS.TOURNAMENT_UNREGISTER : TRACK_EVENTS.TOURNAMENT_REGISTER,
      store.AuthStore,
      {
        tournamentId: tourney.tourneyId,
        tournamentName: tourney.tourneyName,
        ticketAvailable: ticketAvailable,
        buyIn: buyIn
      },
    )
    await setTourneyRegistration(action, tourney.tourneyId, tourney.serverId, tourney.gameType, tourney.serverUrl, authDetails.userNickname)
    !isUserRegistered && trackEventCleverTap(TRACK_EVENTS.TOURNAMENT_REGISTRATION_SUCCESS, store.AuthStore)
    hide()
    setLoading(false)
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <SwipeModal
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
            <Text style={styles.TitleText}>{messageToBeDisplayed}
            </Text>
          </View>
          <View style={styles.ContentContainer}>
            <View style={styles.BalanceView}>
              <View style={styles.BuyInContainer}>
                {tourneyCoinType === 1 && !ticketAvailable
                  ? (
                    <View style={styles.BuyInRow}>
                      <CustomImage style={styles.TableRoundButton} source={images['image_buy_in']} />
                      <Text style={styles.AmountText}>{convertNumberToCommasKLC(Number(buyIn), true, false, true)}</Text>
                    </View>
                    )
                  : (
                    <View style={styles.BuyInRow}>
                      <Icon name={'my-tickets'} size={18} />
                      <Text style={styles.AmountText}>Ticket</Text>
                    </View>
                    )}
                <Text style={styles.StaticTextLeft}>Buy-in</Text>
              </View>

              <View style={styles.BalanceContainer}>
                <View style={styles.BalanceRow}>
                  <CustomImage style={styles.TableRoundButton} source={images['image_buy_in']} />
                  <Text style={styles.AmountText}>
                    {convertNumberToCommasKLC(Number(myBalance), true, false, true)}
                  </Text>
                </View>
                <Text style={styles.StaticTextRight}>My Balance</Text>
              </View>
            </View>
            {showPromoBalanceText && (
              <Text style={styles.BonusNotAllowedText}>{translate('tourney.promoBalanceNotAllowed')}</Text>
            )}
            <CustomTouchableOpacity
              onPress={canRegisterOrUnregister ? register : hide}
              disabled={isLoading || buttonDisabled}
              style={styles.Button}
            >
              {
                !isLoading
                  ? <Text style={styles.ButtonText}>{buttonText}</Text>
                  : <ActivityIndicator color={'white'} />
              }
            </CustomTouchableOpacity>
          </View>
        </View>
      </View>
    </SwipeModal>
  )
})
)
