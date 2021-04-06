import React, { useState } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { LoadProgress, ScreenHeader } from '@components'
import { Device } from '@utils'
import { observer } from 'mobx-react-lite'
import { styles } from '../cashier-add-card/cashier-add-card.styles'

export interface CashierCoinSummaryProps {}

const ScreenId = 'Cashier.CoinSummary'

export const CashierCoinSummary: React.FunctionComponent<CashierCoinSummaryProps> = observer((props) => {
  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Coin Summary'} />
      {/* {false && ( */}
      {/*  <View style={styles.AbsoluteCenter}> */}
      {/*    <LoadProgress visible={true}/> */}
      {/*  </View> */}
      {/* )} */}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.KeyboardView}>
        <ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          <View/>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
})
