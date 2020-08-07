import * as React from 'react'
import { FunctionComponent, useState } from 'react'
import { Modal } from '../../components/modal/modal'
import { View, Text, Image, TouchableOpacity, Alert } from 'react-native'
import { TourneyDetailsModalStyles as styles } from './modal-screen.styles'
import { observer } from 'mobx-react-lite'
import { useStores } from '../../../../models'

const buyInSource = require('./assets/buyIn/buyIn.png')

export interface ModalScreenProps {
  route: any
}

export const TourneyDetailsModalScreen: FunctionComponent<ModalScreenProps> = observer(({ route }) => {
  const store = useStores()
  const [isModalVisible, setModalVisible] = useState(true)
  const balance = store.UserInfoStore.userBalance
  const { isRegistered, buyIn, setTourneyRegistration } = store.TourneyStore.tourneyDetails

  const isBalance = balance >= buyIn

  const close = () => {
    setModalVisible(false)
  }
  const register = async () => {
    const { tournamentId, serverId, gameType, serverURL } = route.params
    const action = isRegistered ? "REGISTER" : 'UNREGISTER'
    await setTourneyRegistration(action, tournamentId, serverId, gameType, serverURL)
    if (!store.TourneyStore.tourneyDetails.isRegistered) {
      Alert.alert("Registration failed")
    } else {
      close()
    }
  }

  return (
    <Modal title={isBalance ? 'Are you sure you want to register?' : 'Insufficient balance'} isVisible={isModalVisible}>
      <View style={styles.Container}>
        <View style={styles.BalanceView}>
          <View style={styles.BuyInContainer}>
            <View style={styles.BuyInRow}>
              <Image style={styles.Icon} source={buyInSource}/>
              <Text style={styles.AmountText}>{buyIn}K</Text>
            </View>
            <Text style={[styles.StaticText, { marginLeft: 11 }]}>Buy in</Text>
          </View>

          <View style={styles.BalanceContainer}>
            <View style={styles.BalanceRow}>
              <Image style={styles.Icon} source={buyInSource}/>
              <Text style={styles.AmountText}>{balance}K</Text>
            </View>
            <Text style={[styles.StaticText, { marginRight: 11 }]}>Balance</Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={isBalance ? register : close }
          style={styles.Button}
        >
          <Text style={styles.ButtonText}> {isBalance ? 'REGISTER' : 'ADD CASH'} </Text>
        </TouchableOpacity>
      </View>
    </Modal>
  )
})
