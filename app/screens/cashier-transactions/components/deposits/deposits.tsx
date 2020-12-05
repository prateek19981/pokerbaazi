import * as React from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { observer, useObserver } from 'mobx-react-lite'
import { Animated, ScrollView, Text, TouchableOpacity, View, FlatList } from 'react-native'
import { styles } from './deposits.styles'
import { CardView, InfoButton, LoadProgress, OtpModal, useToaster } from '../../../../components'
import { colors, Icon } from '@theme'
import { FilterButtonsProps } from '../../../home-tourney-details/components/filter-buttons/filter-buttons.props'
import ScissorIcon from './scissor-icon.svg'
import { useStores } from '@models'
import { useIsFocused } from '@react-navigation/native'
import { convertNumberToCommasKLC } from '@utils'

const ScreenID = 'DepositsMyTransaction'

export interface DepositsScreenProps {}

export const Deposits: React.FunctionComponent<DepositsScreenProps> = observer(props => {
  const rootStore = useStores()
  const isFocused = useIsFocused()
  const [revertTransId, setRevertTransId] = useState('')

  const {
    getSelectedTransactionType,
    setSelectedIndex,
    updateSelectedIndex,
  } = rootStore.WalletTransactionStore
  const transactionTypeData = getSelectedTransactionType()
  // console.log('transactionTypeData: ', transactionTypeData)
  const transactionSubTypeData = transactionTypeData.getSelectedSubTransactionType()
  // console.log('transactionSubTypeData: ', transactionSubTypeData)
  const { transData, totalPages, isWalletTransactionLoading, revertTransaction } = transactionSubTypeData
  // console.log('transData :', transData)
  const { personalInformation, getProfileDetails } = rootStore.UserStore
  const { isOTPDialogOpen, requestOtp, sendingOTP, toggleOTPDialog } = rootStore.WithDrawStore

  useToaster(ScreenID, rootStore.WithDrawStore)
  useEffect(() => {
    updateSelectedIndex(ScreenID, 0)
    // transactionTypeData.setSelectedIndex(ScreenID, 1)
  }, [])

  useEffect(() => {
    if (isFocused) {
      // getProfileDetails("PersonalInfo", ['personal_info'])
      // setSelectedIndex(ScreenID, 0)
      // setSelectedIndex(ScreenID, 2)
      updateSelectedIndex(ScreenID, 0)
      transactionTypeData.setSelectedIndex(ScreenID, 1)
    }
  }, [isFocused])

  const otpRequest = () => {
    requestOtp(ScreenID, personalInformation.mobile)
  }

  const onRevert = (transId) => {
    setRevertTransId(transId)
    otpRequest()
  }

  const onOTPSubmit = (otp) => {
    toggleOTPDialog(false)
    revertTransaction(ScreenID, revertTransId, 'cash', otp)
  }

  const renderItem = useCallback(({ item, index }) => {
    const statusColor = item.status === 'Pending' ? 'yellow00' : item.status === 'Success' ? 'green22' : 'brown73'
    return (
      <CardView key={item.transId} style={styles.CardContainer}>
        <View style={styles.TextContainer}>
          <Text style={styles.LeftText}>{item.transId}</Text>
          <Text style={styles.RightText}>{item.date}</Text>
        </View>
        <View style={styles.CardContent}>
          <View style={{ flex: 1 }}>
            <Text style={styles.LeftText}>{item.subType}</Text>
            <Text style={[styles.RightText, { color: colors.palette[statusColor] }]}>{item.status}</Text>
          </View>
          {item.deposit_code && item.deposit_code !== '' &&
            <View style={styles.DepositCodeContainer}>
              <ScissorIcon style={{ alignSelf: 'flex-start' }} />
              <TouchableOpacity style={styles.DepositCodeButton}>
                <Text style={styles.DepositCodeButtonText}>Welcome 100</Text>
              </TouchableOpacity>
            </View>
          }
          {item.status === 'pending' && <InfoButton onPress={() => { onRevert(item.transId) }} label={'Revert'} />}
          <View style={styles.CashBalanceValue}>
            <Text style={styles.BalanceText}>{'\u20B9'}{convertNumberToCommasKLC(item.amount, false, true)}</Text>
          </View>
        </View>
      </CardView>
    )
  }, [])

  const onEndReached = () => {
    if (totalPages > transData.length) {
      transactionSubTypeData.fetchData('Real.setSelectedIndex', 'real', 50)
    }
  }

  return (
    <View style={styles.Container}>
      {/* <FilterButtons filters={['Deposits', 'Withdrawals', 'All Transactions']} transactionTypeData={transactionTypeData}/> */}
      {isWalletTransactionLoading && (
        <View style={styles.LoaderContainer}>
          <LoadProgress visible={isWalletTransactionLoading} />
        </View>
      )}
      <FlatList
        keyExtractor={(item) => (item.transId)}
        // keyExtractor={(item, index) => `${item.transId}${+Math.random()}`}
        data={transData}
        renderItem={renderItem}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.1}
      />
      <OtpModal enabled={isOTPDialogOpen}
        phoneNo={personalInformation.mobile}
        email={personalInformation.email}
        onOTPSubmit={onOTPSubmit}
        onResend={otpRequest} />
    </View>
  )
})
