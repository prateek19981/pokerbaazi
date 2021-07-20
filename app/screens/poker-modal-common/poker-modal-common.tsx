import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-common.styles'
import { SwipeModal } from '@components'
import { useStores } from '@models'
import { useGameState } from '../poker-table-main/poker-table-main-state'
import { PokerTableState } from '../poker-table-main/poker-table-main-state.props'
import { useNavigation } from '@react-navigation/native'
import { PokerTableView } from '../../models/poker-tables/poker-table-view'
import { Sentry } from '@services'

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
  const { state, table } = props

  const store = useStores()
  const navigation = useNavigation()
  const [buttons, setButtons] = useState([])
  const gameState = useGameState(table?.roomId)

  const commmonModalRef = useRef(null)
  const headerInputRef = useRef<TextInput>(null)
  const descriptionInputRef = useRef<TextInput>(null)
  const messageId = useRef<number>(null)
  const { personalInformation } = store.UserStore

  const hide = useRef(() => {
    if (!commmonModalRef?.current) {
      Sentry.log(`Screen: poker-modal-common, method: hide, ref: commmonModalRef, refValue: ${commmonModalRef}`)
    }
    commmonModalRef.current && commmonModalRef.current.hide()
    messageId.current = null
  }).current

  const buyChips = useRef(() => {
    hide()
    const params = { goBackRoute: 'PokerTableMain', goBackRouteParams: { openTableIds: null } }
    if (personalInformation.firstName && personalInformation.firstName !== 'none') {
      navigation.navigate('CashierAddCash', params)
    } else {
      navigation.navigate('CashierAddName', params)
    }
  }).current

  const setData = useRef((data) => {
    if (data.id === MESSAGE_ID.NO_BALANCE) {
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
    if (!commmonModalRef?.current) {
      Sentry.log(`Screen: poker-modal-common, method: show, ref: commmonModalRef, refValue: ${commmonModalRef}`)
    }
    commmonModalRef.current && commmonModalRef.current.show()
    setData(data)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <SwipeModal
      ref={commmonModalRef}
      tag={'PokerModalCommon'}
      onBackdropPress={hide}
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
            activeOpacity={0.6}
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
