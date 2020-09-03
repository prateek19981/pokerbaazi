import React, { FunctionComponent as Component, memo, useEffect, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './table-modal-rebuy.styles'
import { TableModalRebuyProps } from './table-modal-rebuy.props'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { colors } from '@theme'
import { useStores } from '@models'
import { SwipeModal } from '@components'
import { observer } from 'mobx-react-lite'

export const TableModalRebuy: Component<TableModalRebuyProps> = memo(
  observer(props => {
    const { visible, onCloseModal, routeKey, tableId } = props
    const [progressPercents, setProgressPercents] = useState(100)
    const store = useStores()
    const table = store.OpenGameTables.GameTables.get(tableId)
    const userInfo = store.UserInfoStore
    const sendRebuyReq = async () => {
      await table.reBuyChips()
      onCloseModal && onCloseModal()
    }
    const sendDoubleRebuyReq = async () => {
      // await table.autoReBuyUserChips()
      onCloseModal && onCloseModal()
    }
    useEffect(() => {
      let timeout
      if (progressPercents / 5 > 0) {
        timeout = setTimeout(function() {
          setProgressPercents(prevState => prevState - 5)
        }, 1000)
      } else {
        // visible && setProgressPercents(0)
        onCloseModal && onCloseModal()
      }

      return () => {
        clearTimeout(timeout)
        if (!visible) setProgressPercents(100)
      }
    }, [progressPercents, visible])

    return (
      <SwipeModal
        isVisible={visible}
        onBackdropPress={onCloseModal}
        onModalHide={onCloseModal}
        showHeader={false}
        containerStyle={styles.Modal}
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
            {routeKey === 'Re-buy' ? (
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

            {routeKey === 'Re-buy' ? (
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
      </SwipeModal>
    )
  }),
)
