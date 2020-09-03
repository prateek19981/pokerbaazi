import React, { FunctionComponent as Component, memo } from 'react'
import { Text, View, TouchableOpacity } from 'react-native'
import { styles } from './table-modal-addon.styles'
import { colors } from '@theme'
import { TableModalAddonProps } from './table-modal-addon.props'
import { useStores } from '@models'
import { SwipeModal } from '@components'
import { observer } from 'mobx-react-lite'

export const TableModalAddon: Component<TableModalAddonProps> = memo(
  observer(props => {
    const { visible, onCloseModal, balance = '24.52K', tableId } = props
    const store = useStores()
    const table = store.OpenGameTables.GameTables.get(tableId)
    const userInfo = store.UserInfoStore
    const sendAddOnReq = async () => {
      await table.addOnUserChips()
      onCloseModal && onCloseModal()
    }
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
            <Text style={styles.Title}>Add-on</Text>
          </View>
          <View style={styles.Container}>
            <View style={styles.BalanceContainer}>
              <Text style={styles.Balance}>Balance : </Text>
              <Text style={[styles.Balance, styles.BalanceValue]}>{userInfo.userBalance}</Text>
            </View>
            <View style={styles.TopUpContainer}>
              <Text style={styles.TopUpText}>Add-on Cost:</Text>
              <Text style={[styles.TopUpText, styles.BalanceChips]}>2,500 (10K Chips)</Text>
            </View>

            <View style={styles.TopUpButtonContainer}>
              <TouchableOpacity activeOpacity={0.3} style={styles.TopUpButton} onPress={sendAddOnReq}>
                <Text style={styles.TopUpButtonText}>Rebuy</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SwipeModal>
    )
  }),
)
