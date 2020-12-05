import * as React from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { observer, useObserver } from 'mobx-react-lite'
import { Animated, ScrollView, Text, TouchableOpacity, View, FlatList } from 'react-native'
import { styles } from './real-cash.styles'
import { CardView, InfoButton, LoadProgress, OtpModal, useToaster } from '../../../../components'
import { colors, Icon } from '@theme'
import { FilterButtonsProps } from '../../../home-tourney-details/components/filter-buttons/filter-buttons.props'
import ScissorIcon from './scissor.svg'
import { useStores } from '@models'
import { useIsFocused } from '@react-navigation/native'
import { convertNumberToCommasKLC } from '@utils'

const ANIMATION_DURATION = 250
const ScreenID = 'RealCashMyTransaction'

export interface RealCashScreenProps {}

export const FilterButtons: React.FunctionComponent<FilterButtonsProps> = props => {
  const { filters = [], transactionTypeData } = props
  // selectedIndex
  // console.log('transactionTypeData.selectedIndex', transactionTypeData.selectedIndex)
  const buttons = filters.map(() => ({
    // eslint-disable-next-line
    check: useState(false),
    // eslint-disable-next-line
    value: useState(new Animated.Value(0))
  }))
  // eslint-disable-next-line
  const _filterButton = filters.map(() => useRef(null))
  return useObserver(() => (
    <View style={styles.Row}>
      {filters.map((title, index) => {
        const titleColor = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [colors.palette.grey9E, colors.palette.blue04],
        })
        const borderColor = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [
            colors.palette.grey9E,
            buttons[index].check[1] && colors.palette.blue04,
          ],
        })
        const iconWidth = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [0, 12 + 4],
        })
        const iconOpacity = buttons[index].value[0]
        const iconScale = buttons[index].value[0]
        const iconContainerStyle = {
          width: iconWidth,
          opacity: iconOpacity,
          transform: [{ scale: iconScale }],
        }
        const handleFilterButtonPress = () => {
          if (!buttons[index].check[0]) {
            transactionTypeData.setSelectedIndex(ScreenID, index + 1)
          } else {
            transactionTypeData.setSelectedIndex(ScreenID, 0)
          }
          buttons.map((item, i) => {
            if (i === index) {
              Animated.timing(buttons[index].value[0], {
                duration: ANIMATION_DURATION,
                useNativeDriver: false,
                toValue: buttons[index].check[0] ? 0 : 1,
              }).start()
              buttons[index].check[1](v => !v)
            } else {
              Animated.timing(buttons[i].value[0], {
                duration: ANIMATION_DURATION,
                useNativeDriver: false,
                toValue: 0,
              }).start()
              buttons[i].check[1](v => false)
            }
          })
        }
        return (
          <TouchableOpacity
            key={'button-' + index}
            style={styles.ButtonContainer}
            activeOpacity={0.75}
            ref={_filterButton[index]}
            onPress={() => {
              setTimeout(() => {
                handleFilterButtonPress()
              }, 0)
            }}
          >
            <Animated.View style={styles.ButtonBackground}>
              <Animated.View style={[styles.ButtonBorder, { borderColor }]}>
                <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
                  <Icon name={'tick-icon'} size={14} style={styles.TableRoundButton} color={colors.palette.blue04} />
                </Animated.View>
                <Animated.Text style={[styles.TableButtonTitle, { color: titleColor }]}>{title}</Animated.Text>
              </Animated.View>
            </Animated.View>
          </TouchableOpacity>
        )
      })}
    </View>
  ))
}

export const RealCash: React.FunctionComponent<RealCashScreenProps> = observer(props => {
  const rootStore = useStores()
  const isFocused = useIsFocused()
  const [revertTransId, setRevertTransId] = useState('')

  const {
    getSelectedTransactionType,
    setSelectedIndex,
  } = rootStore.WalletTransactionStore
  const transactionTypeData = getSelectedTransactionType()
  const transactionSubTypeData = transactionTypeData.getSelectedSubTransactionType()
  const { transData, totalPages, isWalletTransactionLoading, revertTransaction } = transactionSubTypeData
  const { personalInformation, getProfileDetails } = rootStore.UserStore
  const { isOTPDialogOpen, requestOtp, sendingOTP, toggleOTPDialog } = rootStore.WithDrawStore

  useToaster(ScreenID, rootStore.WithDrawStore)

  useEffect(() => {
    if (isFocused) {
      getProfileDetails("PersonalInfo", ['personal_info'])
      setSelectedIndex(ScreenID, 0)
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
    const statusColor = item.status === 'In-Process' ? 'yellow00' : item.status === 'Approved' ? 'green22' : 'brown73'
    return (
      <CardView key={item.transId} style={styles.CardContainer}>
        <View style={styles.textContainer}>
          <Text style={styles.leftText}>{item.transId}</Text>
          <Text style={styles.rightText}>{item.date}</Text>
        </View>
        <View style={styles.CardContent}>
          <View style={{ flex: 1 }}>
            <Text style={styles.leftText}>{item.subType}</Text>
            <Text style={[styles.rightText, { color: colors.palette[statusColor] }]}>{item.status}</Text>
          </View>
          <InfoButton onPress={() => { onRevert(item.transId) }} label={'Revert'}/>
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
      <FilterButtons filters={['Deposits', 'Withdrawals', 'All Transactions']} transactionTypeData={transactionTypeData}/>
      {isWalletTransactionLoading && (
        <View style={styles.LoaderContainer}>
          <LoadProgress visible={isWalletTransactionLoading} />
        </View>
      )}
      <FlatList
        keyExtractor={(item) => (item.transId)}
        // keyExtractor={(item, index) => `${item.transId}${+new Date()}`}
        data={transData}
        renderItem={renderItem}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.1}
      />
      <OtpModal enabled={isOTPDialogOpen} phoneNo={personalInformation.mobile} email={personalInformation.email} onOTPSubmit={onOTPSubmit} onResend={otpRequest}/>
    </View>
  )
})
