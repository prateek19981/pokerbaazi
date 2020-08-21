import React, { FunctionComponent as Component, memo, useEffect, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './table-modal-rebuy.styles'
import { TableModalRebuyProps } from './table-modal-rebuy.props'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import Modal from 'react-native-modal'
import { colors } from '@theme'
import { useStores } from '@models'

export const TableModalRebuy: Component<TableModalRebuyProps> = memo(props => {
  const [progressPercents, setProgressPercents] = useState(0)
  const store = useStores()
  const tableId = props.tableId
  const table = store.GameTables.get(tableId)
  const userInfo = store.UserInfoStore
  const sendRebuyReq = async () => {
    await table.reBuyChips()
    props.toggleModal()
  }
  const sendDoubleRebuyReq = async () => {
    // await table.autoReBuyUserChips()
    props.toggleModal()
  }
  useEffect(() => {
    let timeout
    if (progressPercents / 5 < 20) {
      timeout = setTimeout(function() {
        setProgressPercents(prevState => prevState + 5)
      }, 1000)
    } else {
      props.visible && setProgressPercents(0)
      props.visible && props.toggleModal()
    }

    return () => {
      clearTimeout(timeout)
    }
  }, [progressPercents])

  return (
    <Modal
      backdropColor={colors.palette.black90}
      useNativeDriver={false}
      isVisible={props.visible}
      onBackdropPress={() => {
        props.toggleModal()
      }}
      onSwipeComplete={() => {
        props.toggleModal()
      }}
      backdropOpacity={1}
      backdropTransitionOutTiming={0}
      swipeDirection={['down']}
      scrollOffset={10}
      propagateSwipe={true}
      hideModalContentWhileAnimating={true}
      style={styles.Modal}
    >
      <View style={styles.Container}>
        <View style={styles.Header}>
          <View style={styles.Nodge} />
          <Text style={styles.Title}>Re-buy</Text>
        </View>
        <View style={styles.ContentContainer}>
          <View style={styles.BalanceContainer}>
            <View style={styles.BalanceView}>
              <Text style={styles.Balance}>Balance : </Text>
              <Text style={[styles.Balance, styles.BalanceAmt]}>{userInfo.userBalance}</Text>
            </View>
            <View>
              <AnimatedCircularProgress
                rotation={0}
                size={40}
                width={2}
                fill={progressPercents}
                tintColor={colors.palette.blue06}
                backgroundColor={colors.palette.black1A}
              />
              <Text style={styles.ProgressNumber}>{progressPercents / 5}</Text>
            </View>
          </View>
          {props.routeKey === 'Re-buy' ? (
            <View style={styles.TopUpContainer}>
              <Text style={styles.TopUpTitleText}>Re-buy Cost:</Text>
              <Text style={[styles.TopUpText, styles.TopUpAmt]}>2,500 (10K Chips)</Text>
            </View>
          ) : (
            <View>
              <View style={styles.TopUpDoubleContainer}>
                <Text style={styles.TopUpTitleText}> Re-buy Cost:</Text>
                <Text style={[styles.TopUpText, styles.TopUpAmt]}>2,500 (10K Chips)</Text>
              </View>
              <View style={[styles.TopUpDoubleContainer, styles.DoubleRebuyContainer]}>
                <Text style={styles.TopUpTitleText}>Double Re-buy Cost:</Text>
                <Text style={[styles.TopUpText, styles.TopUpAmt]}>5,000 (20K Chips)</Text>
              </View>
            </View>
          )}

          {props.routeKey === 'Re-buy' ? (
            <View style={styles.TopUpButtonContainer}>
              <TouchableOpacity activeOpacity={0.3} style={styles.TopUpButton} onPress={() => {}}>
                <Text style={styles.TopUpButtonText}>Rebuy</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.TopUpDoubleButtonContainer}>
              <TouchableOpacity activeOpacity={0.3} style={styles.TopUpButton} onPress={sendRebuyReq}>
                <Text style={styles.TopUpButtonText}>Rebuy</Text>
              </TouchableOpacity>
              <TouchableOpacity activeOpacity={0.3} style={styles.TopUpButton} onPress={() => {}}>
                <Text style={styles.TopUpButtonText}>Double Rebuy</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </Modal>
  )
})
