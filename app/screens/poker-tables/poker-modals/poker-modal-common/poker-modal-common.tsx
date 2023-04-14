import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomPressable, CustomText, CustomTextInput, ModalType, SwipeModal } from '@components'

import { styles } from './poker-modal-common.styles'
import { PokerTableState } from '../../poker-table-main/poker-table-main-state.props'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { Device, EVENT_INITIATIONS } from '@utils'
import { useStores } from '@models'
import { PokerGameUtils } from '../../poker-table-main/utils'

interface PokerModalCommonComponentProps {
  state?: PokerTableState
  tableIndex?: number
  table?: PokerTableView
}

enum MESSAGE_ID {
  IP_BLOCK = 298,
  NO_BALANCE = 299

}
// TODO - Refactor to make it dynamic for multiple messages and header - by Bhavya
export const PokerModalCommon = memo(forwardRef((props: PokerModalCommonComponentProps, ref) => {

  const navigation = useNavigation()
  const [buttons, setButtons] = useState([])

  const commonModalRef = useRef(null)
  const headerInputRef = useRef(null)
  const descriptionInputRef = useRef(null)
  const secondHeaderRef = useRef<View>(null)
  const secondHeaderInputRef = useRef(null)
  const secondDescriptionInputRef = useRef(null)
  const footerTextRef = useRef(null)
  const messageId = useRef<number>(null)
  const store = useStores()

  const hide = useRef(() => {
    commonModalRef.current?.hide()
    messageId.current = null
  }).current

  const buyChips = useRef(() => {
    hide()
    if (Device.isFull) {
      PokerGameUtils.handleAddCash(navigation, store, EVENT_INITIATIONS.GAME_TABLE)
    } else {
      store.CashierStore.claimPracticeChips()
    }
  }).current

  const setData = useRef((data) => {
    if (data.id === MESSAGE_ID.NO_BALANCE) {
      const buttons = [
        { label: Device.isFull ? 'Buy chips' : 'Claim Chips', handler: buyChips },
        { label: 'Leave seat', handler: data.leaveSeatAction },
      ]

      if (!data.isAllInFold) {
        buttons.unshift({ label: 'Top-up', handler: data.topUpAction })
      }

      data = {
        buttons,
        description: data.message,
        header: 'Rebuy',
        id: MESSAGE_ID.NO_BALANCE
      }
    } else {
      data = {
        buttons: data.buttons?.length ? data.buttons : [{ label: 'Okay', handler: hide }],
        description: data.message,
        header: data.header || 'Info',
        secondHeader: data.secondHeader,
        secondDescription: data.secondDescription,
        footerText: data.footerText,
        leftAlign: data.leftAlign || false
      }
    }

    if (data.secondHeader && data.secondDescription) {
      secondHeaderRef.current.setNativeProps({ display: 'flex' })
      secondHeaderInputRef.current.setNativeProps({ text: `${data.secondHeader || ''}` })
      secondDescriptionInputRef.current.setNativeProps({ text: `${data.secondDescription || ''}` })
      footerTextRef.current.setNativeProps({ text: `${data.footerText || ''}` })
    } else {
      secondHeaderRef.current.setNativeProps({ display: 'none' })
    }

    if (data.leftAlign) {
      descriptionInputRef.current.setNativeProps({ style: { textAlign: 'left' } })
    } else {
      descriptionInputRef.current.setNativeProps({ style: { textAlign: 'center' } })
    }

    headerInputRef.current.setNativeProps({ text: `${data.header || ''}` })
    descriptionInputRef.current.setNativeProps({ text: `${data.description || ''}` })
    messageId.current = data.id
    setButtons(data.buttons)
  }).current

  const show = useRef((data) => {
    setData(data)
    commonModalRef?.current && commonModalRef.current.show()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <SwipeModal
      ref={commonModalRef}
      tag={'PokerModalCommon'}
      onBackdropPress={hide}
      onModalHide={hide}
      showHeader={false}
      contentContainerStyle={styles.Container}
      modalStyle={styles.Modal}
      modalType={ModalType.NON_ANIMATED}
    >

      <CustomTextInput
        ref={headerInputRef}
        style={styles.HeaderText}
        editable={false}
        underlineColorAndroid={null}
        multiline={true}
      />
      <CustomTextInput
        ref={descriptionInputRef}
        style={styles.ContentText}
        editable={false}
        underlineColorAndroid={null}
        multiline={true}
      />
      <View ref={secondHeaderRef} style={styles.SecondHeader}>
          <CustomTextInput
            ref={secondHeaderInputRef}
            style={styles.HeaderText}
            editable={false}
            underlineColorAndroid={null}
            multiline={true}
          />
          <CustomTextInput
            ref={secondDescriptionInputRef}
            style={styles.ContentText}
            editable={false}
            underlineColorAndroid={null}
            multiline={true}
          />
          <CustomTextInput
            ref={footerTextRef}
            style={styles.FooterText}
            editable={false}
            underlineColorAndroid={null}
            multiline={true}
          />
      </View>

      <View style={styles.ContentContainer}>
        {buttons.length ? buttons.map((item, index) => (
          <CustomPressable
            key={index}
            style={styles.ButtonContainer}
            onPress={item.handler}
            useRn={true}
            debounceDelay={item.debounceDelay}
          >
            <CustomText style={styles.ButtonText}>{item.label}</CustomText>
          </CustomPressable>
        )) : null}
      </View>

    </SwipeModal>
  )
}),
() => true
)
