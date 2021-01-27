import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-common.styles'
import { SwipeModal } from '@components'
import { useStores } from '@models'
import { useGameState } from '../poker-table-main/poker-table-main-state'
import { PokerTableState } from '../poker-table-main/poker-table-main-state.props'
import { useNavigation } from '@react-navigation/native'
import { PokerTableView } from '../../models/poker-tables/poker-table-view'

interface PokerModalCommonComponentProps {
  state: PokerTableState
  tableIndex: nunmber
  table: PokerTableView
}

export const PokerModalCommon = memo(forwardRef((props: PokerModalCommonComponentProps, ref) => {
  const { state, table, tableIndex } = props

  const store = useStores()
  const navigation = useNavigation()
  const [buttons, setButtons] = useState([])
  const gameState = useGameState(tableIndex)

  const commmonModalRef = useRef(null)
  const headerInputRef = useRef<TextInput>(null)
  const descriptionInputRef = useRef<TextInput>(null)
  const messageId = useRef<number>(null)

  const hide = useRef(() => {
    commmonModalRef.current.hide()
    // if (messageId.current === 299) {
    //   state.setState({ showTableNoBalanceMessage: false })
    // }
    messageId.current = null
  }).current

  const topUpAction = useRef(() => {
    hide()
    store.PokerTables.setShowTopup(true)
  }).current

  const leaveSeatAction = useRef(() => {
    hide()
    table.c.leaveSeat(gameState.state?.userSeatId)
  }).current

  const buyChips = useRef(() => {
    hide()
    navigation.navigate('HomeNavigator', { screen: 'CashierAddCash', params: { goBackRoute: 'PokerTableMain' } })
  }).current

  const setData = useRef((data) => {
    if (data.gameTableMessagesDetails.id === 299) {
      data = {
        buttons: [
          { label: 'Top-up', handler: topUpAction },
          { label: 'Buy chips', handler: buyChips },
          { label: 'Leave seat', handler: leaveSeatAction }
        ],
        description: data.gameTableMessagesDetails.message,
        header: 'Rebuy',
        id: 299
      }
    } else {
      data = {
        buttons: [{ label: 'Ok', handler: hide }],
        description: data.gameTableMessagesDetails.message,
        header: 'Info',
      }
    }
    headerInputRef.current.setNativeProps({ text: `${data.header || ''}` })
    descriptionInputRef.current.setNativeProps({ text: `${data.description || ''}` })
    messageId.current = data.id
    setButtons(data.buttons)
  }).current

  const show = useRef((data) => {
    commmonModalRef.current.show()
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
    >
      <View style={styles.Container}>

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
              style={styles.buttonContainer}
              onPress={item.handler}>
              <Text style={styles.ButtonText}>{item.label}</Text>
            </TouchableOpacity>
          )) : null}
        </View>

      </View>
    </SwipeModal>
  )
}),
() => true
)
