import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { SwipeModal } from '@components'
import { config } from '@config'

import { styles } from './poker-modal-common.styles'
import { PokerTableState } from '../../poker-table-main/poker-table-main-state.props'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { useStores } from '@models'
import { GAME_LIST_TYPE } from '@constants'

interface PokerModalCommonComponentProps {
  state?: PokerTableState
  tableIndex?: number
  table?: PokerTableView
}

enum MESSAGE_ID {
  IP_BLOCK = 298,
  NO_BALANCE = 299

}

export const PokerModalCommon = memo(forwardRef((props: PokerModalCommonComponentProps, ref) => {

  const navigation = useNavigation()
  const [buttons, setButtons] = useState([])

  const commonModalRef = useRef(null)
  const headerInputRef = useRef<TextInput>(null)
  const descriptionInputRef = useRef<TextInput>(null)
  const messageId = useRef<number>(null)
  const zoomBuyChips = useRef(null)
  const store = useStores()

  const hide = useRef(() => {
    commonModalRef?.current && commonModalRef.current.hide()
    messageId.current = null
  }).current

  const hideModalAndLeave = useRef(() => {
    hide()
    const activeTable = store.PokerTables.activeTable
    if (activeTable?.newGameEngine && activeTable?.currentUserBustOut) {
      activeTable?.autoExitTable()
      navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, from: 'PokerTable', disableAnimation: true })
    }
  }).current

  const buyChips = useRef(() => {
    hide()
    if (zoomBuyChips.current) {
      navigation.navigate('CashierAddCash')
      zoomBuyChips.current()
    } else {
      const params = { goBackRoute: 'PokerTableMain', goBackRouteParams: { openTableIds: null } }
      navigation.navigate('CashierAddCash', params)
    }
  }).current

  const setData = useRef((data) => {
    if (data.id === MESSAGE_ID.NO_BALANCE) {
      if (data.zoomBuyChips) {
        zoomBuyChips.current = data.zoomBuyChips
      }
      data = {
        buttons: [
          { label: 'Top-up', handler: data.topUpAction },
          { label: 'Buy chips', handler: buyChips },
          { label: 'Leave seat', handler: data.leaveSeatAction }
        ],
        description: data.message,
        header: 'Rebuy',
        id: MESSAGE_ID.NO_BALANCE
      }
    } else {
      data = {
        buttons: data.buttons?.length ? data.buttons : [{ label: 'Okay', handler: hide }],
        description: data.message,
        header: data.header || 'Info',
      }
    }
    headerInputRef.current.setNativeProps({ text: `${data.header || ''}` })
    descriptionInputRef.current.setNativeProps({ text: `${data.description || ''}` })
    messageId.current = data.id
    setButtons(data.buttons)
  }).current

  const show = useRef((data) => {
    commonModalRef?.current && commonModalRef.current.show()
    setData(data)
  }).current

  useImperativeHandle(ref, () => ({ show, hide, hideModalAndLeave }))

  return (
    <SwipeModal
      ref={commonModalRef}
      tag={'PokerModalCommon'}
      onBackdropPress={hideModalAndLeave}
      onModalHide={hide}
      showHeader={false}
      inOutAnimation={'fade'}
      animationDuration={75}
      contentContainerStyle={styles.Container}
      modalStyle={styles.Modal}
    >

      <TextInput
        ref={headerInputRef}
        style={styles.HeaderText}
        editable={false}
        underlineColorAndroid={null}
        multiline={true}
      />
      <TextInput
        ref={descriptionInputRef}
        style={styles.ContentText}
        editable={false}
        underlineColorAndroid={null}
        multiline={true}
      />

      <View style={styles.ContentContainer}>
        {buttons.length ? buttons.map((item, index) => (
          <TouchableOpacity
            key={index}
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            style={styles.ButtonContainer}
            onPress={item.handler}>
            <Text style={styles.ButtonText}>{item.label}</Text>
          </TouchableOpacity>
        )) : null}
      </View>

    </SwipeModal>
  )
}),
() => true
)
