import * as React from 'react'
import { FunctionComponent, useState } from 'react'
import { Modal } from '../../components/modal/modal'
import { View, Text, Image, TouchableOpacity } from 'react-native'
import { TourneyDetailsModalStyles as styles } from './modal-screen.styles'

const buyInSource = require('./assets/buyIn/buyIn.png')

export interface ModalScreenProps {
  route: any
}

export const TourneyDetailsModalScreen: FunctionComponent<ModalScreenProps> = ({ route }) => {
  const { buyIn, balance } = route.params
  return (
    <Modal title={balance >= buyIn ? 'Are you sure you want to register?' : 'Insufficient balance'}>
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
          onPress={() => {}}
          style={styles.Button}
        >
          <Text style={styles.ButtonText}> {balance >= buyIn ? 'REGISTER' : 'ADD CASH'} </Text>
        </TouchableOpacity>
      </View>
    </Modal>
  )
}
