import * as React from 'react'
import { FunctionComponent, memo, useEffect, useState } from 'react'
import { ActivityIndicator, Alert, Image, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native'
import { styles } from './modal-screen.styles'
import { useStores } from '@models'
import { Device } from '@utils'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'

const buyInSource = require('./assets/buy-in/buy-in.png')

export interface ModalScreenProps {
  route: {
    params: {
      item: {
        status: number
        tourneyId: number
        serverId: string
        gameType: number
        serverUrl: string
        name: string
      }
    }
  }
}

export const HomeTourneyDetailsModal: FunctionComponent<ModalScreenProps> = memo(({ route }) => {
  const { item } = route.params
  const store = useStores()
  const navigation = useNavigation()

  const authDetails = store.AuthDetails
  const balance = authDetails.userBalance
  const { buyIn, isRegistered, setTourneyRegistration } = store.HomeTourneysDetails

  const [isModalVisible, setModalVisible] = useState<boolean>(true)
  const [isLoading, setLoading] = useState<boolean>(false)

  const isBalance = balance >= buyIn

  const close = () => {
    navigation.goBack()
  }

  const getServerId = serverId => {
    const [first] = serverId.split('.')

    return +first[first.length - 1]
  }

  const register = async () => {
    const action = isRegistered ? 'UNREGISTER' : 'REGISTER'
    setLoading(true)
    await setTourneyRegistration(action, item.tourneyId, item.serverId, item.gameType, item.serverUrl)
    setLoading(false)

    // FIXME: Remove alert after the 8 table implementation at BE
    Alert.alert('Information', "Unfortunately, current app doesn't support 9-player tables. If you get assigned a 9-player table, it won't be open.",
      [{ text: "Ok", onPress: close }])
  }

  // useEffect(() => {
  //   if (!store.HomeTourneysDetails.isRegistrationDone) {
  //     if (!store.HomeTourneysDetails.isRegistered)) {
  //       Alert.alert('Registration failed')
  //     } else {
  //       close()
  //     }
  //   }
  // }, [store.HomeTourneysDetails.isRegistrationDone])

  // useEffect(() => {
  // unsubscribe.current && unsubscribe.current()
  // }, [])

  return (
    <View style={styles.Container}>
      <TouchableWithoutFeedback onPress={() => navigation.goBack()}>
        <View style={{ flex: 1 }} />
      </TouchableWithoutFeedback>
      <View style={styles.CloseButtonContainer}>
        <View style={styles.CloseHandleContainer} />
      </View>
      <View style={styles.ModalContainer}>
        <View style={styles.TitleContainer}>
          <Text style={styles.TitleText}>
            {isBalance ? isRegistered ? 'Are you sure you want to Unregister?' : 'Are you sure you want to register?' : 'Insufficient balance'}
          </Text>
        </View>
        <View style={styles.ContentContainer}>
          <View style={styles.BalanceView}>
            <View style={styles.BuyInContainer}>
              <View style={styles.BuyInRow}>
                <Image style={styles.TableRoundButton} source={buyInSource}/>
                <Text style={styles.AmountText}>{buyIn}</Text>
              </View>
              <Text style={[styles.StaticText, { marginLeft: 11 }]}>Buy in</Text>
            </View>

            <View style={styles.BalanceContainer}>
              <View style={styles.BalanceRow}>
                <Image style={styles.TableRoundButton} source={buyInSource}/>
                <Text style={styles.AmountText}>{balance}</Text>
              </View>
              <Text style={[styles.StaticText, { marginRight: 11 }]}>Balance</Text>
            </View>
          </View>
          <TouchableOpacity onPress={isBalance ? register : close} disabled={isLoading} style={styles.Button}>
            { !isLoading
              ? <Text style={styles.ButtonText}> {isBalance ? isRegistered ? 'UNREGISTER' : 'REGISTER' : 'ADD CASH'} </Text>
              : <ActivityIndicator />
            }
          </TouchableOpacity>
        </View>
        <SafeAreaView edges={Device.isIOS ? ['bottom'] : []}/>
      </View>
    </View>
  )
})
