import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomPressable, CustomText, ModalAnimation, ModalType, SwipeModal } from '@components'

import { styles } from './poker-modal-common.styles'
import { PokerTableState } from '../../poker-table-main/poker-table-main-state.props'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { Device, EVENT_INITIATIONS } from '@utils'
import { useStores } from '@models'
import { PokerGameUtils } from '../../poker-table-main/utils'
import { SecondHeader, SecondHeaderRef } from "./second-header/second-header"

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

const initialModalData = {
  header: '',
  description: '',
  note: ''
}

enum TEXT_ALIGNMENT {
  LEFT = 'left',
  CENTER = 'center'
}

export const PokerModalCommon = memo(forwardRef((props: PokerModalCommonComponentProps, ref) => {

  const navigation = useNavigation()
  const [buttons, setButtons] = useState([])

  const commonModalRef = useRef(null)
  const [modalData, setModalData] = useState(initialModalData)
  const [descriptionAlignment, setDescriptionAlignment] = useState<TEXT_ALIGNMENT>(TEXT_ALIGNMENT.CENTER)
  const secondHeaderRef = useRef<SecondHeaderRef>(null)

  const messageId = useRef<number>(null)
  const store = useStores()

  const toggleDescriptionAlignment = (alignment: TEXT_ALIGNMENT) => {
    if (descriptionAlignment !== alignment) {
      setDescriptionAlignment(alignment)
    }
  }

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
        { label: Device.isFull ? 'Add Cash' : 'Claim Chips', handler: buyChips },
        { label: 'Leave seat', handler: data.leaveSeatAction },
      ]

      if (!data.isAllInFold) {
        buttons.unshift({ label: 'Top-up', handler: data.topUpAction })
      }

      data = {
        buttons,
        description: data.message,
        header: 'Rebuy',
        id: MESSAGE_ID.NO_BALANCE,
        note: ''
      }
    } else {
      data = {
        buttons: data.buttons?.length ? data.buttons : [{ label: 'Okay', handler: hide }],
        description: data.message,
        header: data.header || 'Info',
        secondHeader: data.secondHeader,
        secondDescription: data.secondDescription,
        footerText: data.footerText,
        leftAlign: data.leftAlign || false,
        note: data.note || ''
      }
    }

    if (data.secondHeader && data.secondDescription) {
      secondHeaderRef.current?.show(data.secondHeader || '', data.secondDescription || '', data.footerText || '')
    } else {
      secondHeaderRef.current?.hide()
    }

    toggleDescriptionAlignment(data.leftAlign ? TEXT_ALIGNMENT.LEFT : TEXT_ALIGNMENT.CENTER)
    setModalData({ header: data.header || '', description: data.description || '', note: data.note || '' })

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
      containerStyle={styles.ModalContainer}
      modalStyle={styles.Modal}
      enableSwipe={true}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SPRING}
      springConfig={{ mass: 0.45 }}
    >
      <View style={styles.Header} >
        <CustomText style={styles.HeaderText}>{modalData.header}</CustomText>
      </View>
      <CustomText style={[styles.ContentText, { textAlign: descriptionAlignment }]}>{modalData.description}</CustomText>
      <SecondHeader ref={secondHeaderRef} />
      {modalData?.note
        ? <View style={styles.NoteContainer}>
            <CustomText style={styles.NoteHeading}>Note: </CustomText>
            <CustomText style={styles.Note}>{modalData.note}</CustomText>
          </View>
        : null
      }
      <View style={styles.ButtonsContainer}>
        {buttons.length
          ? buttons.map((item, index) => (
            <CustomPressable
              key={index}
              style={[styles.ButtonContainer, buttons.length > 2 && styles.ButtonContainerMore, item?.customStyle]}
              onPress={item.handler}
              useRn={true}
              debounceDelay={item.debounceDelay}
            >
              <CustomText style={[styles.ButtonText, item?.customTextStyle]}>{item.label}</CustomText>
            </CustomPressable>
          ))
          : null
        }
      </View>

    </SwipeModal>
  )
}),
() => true
)
