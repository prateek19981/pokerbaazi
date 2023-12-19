import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomText, CustomTouchableOpacity, ModalAnimation, ModalType, SwipeModal } from '@components'

import { styles } from './poker-modal-common.styles'
import { PokerTableState } from '../../poker-table-main/poker-table-main-state.props'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { delay, Device, EVENT_INITIATIONS, parseBool } from '@utils'
import { useStores } from '@models'
import { PokerGameUtils } from '../../poker-table-main/utils'

interface PokerModalCommonComponentProps {
  state?: PokerTableState
  tableIndex?: number
  table?: PokerTableView
}

enum MESSAGE_ID {
  NO_BALANCE = 299
}
// TODO - Refactor to make it dynamic for multiple messages and header - by Bhavya

interface ButtonData {
  label?: string
  handler?: FunctionType
  debounceDelay?: number
  customStyle?: any
  customTextStyle?: any
}

interface SecondHeaderData {
  secondHeader?: string
  secondDescription?: string
  footerText?: string
  isVisible?: boolean
}

enum TEXT_ALIGNMENT {
  LEFT = 'left',
  CENTER = 'center'
}

interface ModalData {
  header?: string
  description?: string
  note?: string
  secondHeaderData?: SecondHeaderData
  buttons?: ButtonData[]
  descriptionAlignment?: TEXT_ALIGNMENT
}

export const PokerModalCommon = memo(forwardRef((props: PokerModalCommonComponentProps, ref) => {

  const store = useStores()
  const navigation = useNavigation()
  const commonModalRef = useRef(null)

  const [modalData, setModalData] = useState<ModalData>(null)

  const hide = useRef(() => {
    commonModalRef.current?.hide()
  }).current

  const buyChips = useRef(async () => {
    hide()
    await delay(100)
    if (Device.isFull) {
      PokerGameUtils.handleAddCash(navigation, store, EVENT_INITIATIONS.GAME_TABLE)
    } else {
      store.CashierStore.claimPracticeChips()
    }
  }).current

  const setData = useRef((data) => {

    const result: ModalData = {
      buttons: data.id === MESSAGE_ID.NO_BALANCE
        ? [
            { label: Device.isFull ? 'Add Cash' : 'Claim Chips', handler: buyChips },
            { label: 'Leave seat', handler: data.leaveSeatAction }
          ]
        : data.buttons?.length ? data.buttons : [{ label: 'Okay', handler: hide }],
      description: data.message,
      header: data.id === MESSAGE_ID.NO_BALANCE ? 'Rebuy' : data.header || 'Info',
      note: data.id === MESSAGE_ID.NO_BALANCE ? '' : data.note || '',
      descriptionAlignment: parseBool(data.leftAlign) ? TEXT_ALIGNMENT.LEFT : TEXT_ALIGNMENT.CENTER,
      secondHeaderData: {
        secondHeader: data.secondHeader || '',
        secondDescription: data.secondDescription || '',
        footerText: data.footerText || ''
      }
    }

    if (!data.isAllInFold && data.id === MESSAGE_ID.NO_BALANCE) {
      result.buttons.unshift({ label: 'Top-up', handler: data.topUpAction })
    }

    if (result) {
      setModalData(result)
    }
  }).current

  const show = useRef((data) => {
    setData(data)
  }).current

  const onModalHide = useRef(() => {
    setModalData(null)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!modalData) {
    return null
  }

  return (
    <SwipeModal
      ref={commonModalRef}
      isVisible={true}
      tag={'PokerModalCommon'}
      onBackdropPress={hide}
      onModalHide={onModalHide}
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
      <CustomText style={[styles.ContentText, { textAlign: modalData.descriptionAlignment }]}>{modalData.description}</CustomText>
      {modalData.secondHeaderData.secondHeader ? <CustomText style={styles.SecondHeaderText}>{modalData.secondHeaderData.secondHeader}</CustomText> : null}
      {modalData.secondHeaderData.secondDescription ? <CustomText style={styles.SecondHeaderContentText}>{modalData.secondHeaderData.secondDescription}</CustomText> : null}
      {modalData.secondHeaderData.footerText ? <CustomText style={styles.SecondHeaderFooterText}>{modalData.secondHeaderData.footerText}</CustomText> : null}
      {modalData?.note
        ? <View style={styles.NoteContainer}>
            <CustomText style={styles.NoteHeading}>Note: </CustomText>
            <CustomText style={styles.Note}>{modalData.note}</CustomText>
          </View>
        : null
      }
      <View style={styles.ButtonsContainer}>
        {modalData.buttons.length
          ? modalData.buttons.map((item, index) => (
            <CustomTouchableOpacity
              key={`$common-modal-button-${item.label || index}`}
              style={[styles.ButtonContainer, modalData.buttons.length > 2 && styles.ButtonContainerMore, item?.customStyle]}
              onPress={item.handler}
              debounceDelay={item.debounceDelay}
            >
              <CustomText style={[styles.ButtonText, item?.customTextStyle]}>{item.label}</CustomText>
            </CustomTouchableOpacity>
          ))
          : null
        }
      </View>
    </SwipeModal>
  )
}), () => true)
