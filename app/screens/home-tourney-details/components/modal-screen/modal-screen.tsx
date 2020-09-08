import * as React from 'react'
import { FunctionComponent, useEffect, useRef, useState } from 'react'
import { Alert, Image, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native'
import { styles } from './modal-screen.styles'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { Device } from '@utils'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'

const buyInSource = require('./assets/buy-in/buy-in.png')

export interface ModalScreenProps {
  route: any
}

export const HomeTourneyDetailsModal: FunctionComponent<ModalScreenProps> = observer(({ route }) => {
  const store = useStores()
  const authDetails = store.AuthDetails
  const navigation = useNavigation()
  const [isModalVisible, setModalVisible] = useState(true)
  const unsubscribe = useRef(null)
  const balance = authDetails.userBalance
  const { isRegistered, buyIn, setTourneyRegistration } = store.HomeTourneysDetails

  const isBalance = balance >= buyIn

  const close = () => {
    setModalVisible(false)
  }
  const register = async () => {
    const { tournamentId, serverId, gameType, serverURL } = route.params
    const action = isRegistered ? 'REGISTER' : 'UNREGISTER'
    unsubscribe.current = await setTourneyRegistration(action, tournamentId, serverId, gameType, serverURL)
    if (!store.HomeTourneysDetails.isRegistered) {
      Alert.alert('Registration failed')
    } else {
      close()
    }
  }
  useEffect(() => {
    unsubscribe.current && unsubscribe.current()
  }, [])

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
            {isBalance ? 'Are you sure you want to register?' : 'Insufficient balance'}
          </Text>
        </View>
        <View style={styles.ContentContainer}>
          <View style={styles.BalanceView}>
            <View style={styles.BuyInContainer}>
              <View style={styles.BuyInRow}>
                <Image style={styles.TableRoundButton} source={buyInSource}/>
                <Text style={styles.AmountText}>{buyIn}K</Text>
              </View>
              <Text style={[styles.StaticText, { marginLeft: 11 }]}>Buy in</Text>
            </View>

            <View style={styles.BalanceContainer}>
              <View style={styles.BalanceRow}>
                <Image style={styles.TableRoundButton} source={buyInSource}/>
                <Text style={styles.AmountText}>{balance}K</Text>
              </View>
              <Text style={[styles.StaticText, { marginRight: 11 }]}>Balance</Text>
            </View>
          </View>
          <TouchableOpacity onPress={isBalance ? register : close} style={styles.Button}>
            <Text style={styles.ButtonText}> {isBalance ? 'REGISTER' : 'ADD CASH'} </Text>
          </TouchableOpacity>
        </View>
        <SafeAreaView edges={Device.isIOS ? ['bottom'] : []}/>
      </View>
    </View>
  )
})
