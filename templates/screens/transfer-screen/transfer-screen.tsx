import * as React from 'react'
import { useRef, useState } from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

import { observer } from 'mobx-react-lite'

import styles from './transfer-screen.styles'
import { colors } from '../../../app/theme'
import SummaryIcon from './assets/summary-icon.svg'


import { TransferScreenProps } from './transfer-screen.props'
import { CardView, InputComponent } from '../../components'

const withdrawalCardView = () => {
  return (
    <CardView
      style={styles.SmallCardView}
      onPress={() => {
      }}
    >
      <SummaryIcon style={styles.ButtonIconPosition}/>
      <View style={styles.ButtonTextContainer}>
        <Text style={styles.OtherGreyStaticText}>Commission Summary</Text>
        <Text style={styles.OtherGreySubText}>View your commission transactions</Text>
      </View>
      <View style={styles.ArrowContainer}>
        <View style={styles.Arrow}/>
      </View>
    </CardView>
  )
}

export const TransferScreen: React.FunctionComponent<TransferScreenProps> = observer(props => {
  const amountRef = useRef(null)

  const {
    withDrawableAvailableBalance = '14,500',
  } = props


  const [withdrawalAmount, setWithdrawalAmount] = useState('')

  return (
    <View style={styles.Wrapper}>
      <StatusBar barStyle="light-content" translucent={true} backgroundColor={colors.palette.transparent}/>
      <KeyboardAvoidingView
        behavior={Platform.OS == 'ios' ? 'padding' : 'height'}
        style={styles.Flex}
      >
        <ScrollView style={styles.Wrapper} keyboardShouldPersistTaps={'handled'}>
          <View style={styles.Container}>
            <View style={styles.WithdrawalAvailableBalance}>
              <Text style={styles.WithdrawalAvailableBalanceText1}>Commission Balance</Text>
              <Text style={styles.WithdrawalAvailableBalanceText2}>
                ₹{withDrawableAvailableBalance}
              </Text>
            </View>
            <CardView style={styles.WithdrawContainer}>
              <InputComponent
                placeholder={'Amount'}
                descriptiveText={' '}
                maxLength={5}
                returnKeyType={'done'}
                keyboardType={'number-pad'}
                value={withdrawalAmount}
                iconVisible={false}
                onChangeText={text => {
                  if (/^\d*$/.test(text)) {
                    setWithdrawalAmount(text)
                  }
                }}
                onSubmitEditing={() => {
                  Keyboard.dismiss()
                }}
                reference={amountRef}
              />
              <TouchableOpacity onPress={() => {
              }} style={styles.WithdrawalButton}>
                <Text style={styles.WithdrawalButtonText}>TRANSFER</Text>
              </TouchableOpacity>
            </CardView>
            {withdrawalCardView()}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
})
