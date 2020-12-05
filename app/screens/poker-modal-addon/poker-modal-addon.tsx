import React, { FunctionComponent as Component } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-addon.styles'
import { PokerModalAddonProps } from './poker-modal-addon.props'
import { useStores } from '@models'
import { SwipeModal } from '@components'
import { observer } from 'mobx-react-lite'

export const PokerModalAddon: Component<PokerModalAddonProps> = observer(props => {
  const { visible, onCloseModal, balance = '24.52K' } = props
  const store = useStores()
  const authDetails = store.AuthDetails
  const table = store.PokerTables.activeTable
  const sendAddOnReq = async () => {
    // SM: Commenting this out, since addOnUserChips was removed!
    // await table.c.addOnUserChips()
    onCloseModal && onCloseModal()
  }
  return (
    <SwipeModal
      isVisible={visible}
      onBackdropPress={onCloseModal}
      onModalHide={onCloseModal}
      showHeader={false}
      animationOffset={-200}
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
            <Text style={[styles.Balance, styles.BalanceValue]}>{authDetails.userBalance}</Text>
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
})
