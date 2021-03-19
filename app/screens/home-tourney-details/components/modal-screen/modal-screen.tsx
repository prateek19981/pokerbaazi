import * as React from 'react'
import { FunctionComponent, memo, useEffect, useState, forwardRef, useRef, useImperativeHandle } from 'react'
import { ActivityIndicator, Alert, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native'
import { styles } from './modal-screen.styles'
import { useStores } from '@models'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { CustomImage } from '../../../../components/custom-image/custom-image'
import { SwipeModal } from '@components'
import { Icon } from '@theme'

const buyInSource = images['image_buy_in']

export interface ModalScreenProps {
  item: {
    status: number
    tourneyId: number
    serverId: string
    gameType: number
    serverUrl: string
    name: string
  }
  buyIn: number
  isUserRegistered: boolean
  setTourneyRegistration: (arg1, arg2, arg3, arg4, arg5, arg6) => Promise<void>
  ticketAvailable: boolean
  tournmentCoinType: number
}

export const HomeTourneyDetailsModal = memo(
  forwardRef((props: ModalScreenProps, ref) => {
    const { item, buyIn, isUserRegistered, setTourneyRegistration, ticketAvailable, tournmentCoinType } = props
    const store = useStores()
    const navigation = useNavigation()
    const modalRef = useRef(null)

    const authDetails = store.AuthDetails
    const balance = authDetails.userBalance

    const [isModalVisible, setModalVisible] = useState<boolean>(true)
    const [isLoading, setLoading] = useState<boolean>(false)

    let messageToBeDisplayed = ''
    let buttonText = ''
    let canRegisterOrUnregister = false

    if (isUserRegistered) {
      messageToBeDisplayed = 'Are you sure you want to un-register?'
      buttonText = 'UNREGISTER'
      canRegisterOrUnregister = true
    } else {
      if (tournmentCoinType === 1) {
        if (balance >= buyIn) {
          messageToBeDisplayed = 'Are you sure you want to register?'
          buttonText = 'REGISTER'
          canRegisterOrUnregister = true
        } else {
          messageToBeDisplayed = 'Your balance is insufficient to register'
          buttonText = 'ADD CASH'
          canRegisterOrUnregister = false
        }
      } else {
        if (ticketAvailable) {
          messageToBeDisplayed = 'Are you sure you want to register?'
          buttonText = 'REGISTER'
          canRegisterOrUnregister = true
        } else {
          messageToBeDisplayed = 'This tournament requires a ticket to register'
          buttonText = 'TICKET UNAVAILABLE'
          canRegisterOrUnregister = false
        }
      }
    }

    const close = () => {
      modalRef.current.hide()
    }

    const getServerId = serverId => {
      const [first] = serverId.split('.')

      return +first[first.length - 1]
    }

    const register = async () => {
      const action = isUserRegistered ? 'UNREGISTER' : 'REGISTER'
      setLoading(true)
      await setTourneyRegistration(action, item.tourneyId, item.serverId, item.gameType, item.serverUrl, authDetails.userNickname)
      setLoading(false)
      modalRef.current.hide()
    }

    useImperativeHandle(ref, () => ({
      show: modalRef.current.show,
      hide: modalRef.current.hide,
    }))

    return (
      <SwipeModal
        ref={modalRef}
        onBackdropPress={close}
        onModalHide={close}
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
                  {/* eslint-disable-next-line no-constant-condition */}
                  {tournmentCoinType === 1 && !ticketAvailable ? (
                    <View style={styles.BuyInRow}>
                      <CustomImage style={styles.TableRoundButton} source={buyInSource} />
                      <Text style={styles.AmountText}>{convertNumberToCommasKLC(Number(buyIn), true, false, true)}</Text>
                    </View>
                  ) : (
                    <View style={styles.BuyInRow}>
                      <Icon name={'my-tickets'} size={18} />
                      <Text style={styles.AmountText}>Ticket</Text>
                    </View>
                  )}
                  <Text style={[styles.StaticText, { marginLeft: 11 }]}>Buy-in</Text>
                </View>

                <View style={styles.BalanceContainer}>
                  <View style={styles.BalanceRow}>
                    <CustomImage style={styles.TableRoundButton} source={buyInSource} />
                    <Text style={styles.AmountText}>
                      {convertNumberToCommasKLC(Number(balance), true, false, true)}
                    </Text>
                  </View>
                  <Text style={[styles.StaticText, { marginRight: 11 }]}>My Balance</Text>
                </View>
              </View>
              <TouchableOpacity onPress={canRegisterOrUnregister ? register : close} disabled={isLoading} style={styles.Button}>
                {!isLoading ? (
                  <Text style={styles.ButtonText}>
                    {' '}
                    {buttonText}{' '}
                  </Text>
                ) : (
                  <ActivityIndicator color={'white'} />
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SwipeModal>
    )
  }),
)
