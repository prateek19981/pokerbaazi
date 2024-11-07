import React, { forwardRef, JSX, memo, Ref, useImperativeHandle, useRef, useState } from 'react'
import { StyleProp, TextStyle, View, ViewStyle } from 'react-native'

import { CustomFastText, CustomTouchableOpacity, ModalAnimation, ModalType, SwipeModal, SwipeModalRef } from '@components'
import { delay, Device, EVENT_INITIATIONS, GameLobbyUtils, parseBool } from '@utils'
import { PokerTableType, useStores } from '@models'

import { PokerTableState } from '../../poker-table-main/poker-table-main-state.props'
import { PokerGameUtils } from '../../poker-table-main/utils'

import { styles } from './poker-modal-common.styles'

interface PokerModalCommonComponentProps {
  state?: PokerTableState
  tableIndex?: number
  table?: PokerTableType
}

interface ButtonData {
  label?: string
  handler?: () => void
  debounceDelay?: number
  customStyle?: StyleProp<ViewStyle>
  customTextStyle?: StyleProp<TextStyle>
}

export enum TEXT_ALIGNMENT {
  LEFT = 'left',
  CENTER = 'center'
}

export interface CommonModalParamsData {
  header?: string
  description?: string
  note?: string
  buttons?: ButtonData[]
  hideDefaultButtons?: boolean
  headerTextTransformNone?: boolean
  descriptionAlignment?: TEXT_ALIGNMENT
  hideOnBackdropPress?: boolean
  leaveSeatAction?: () => void
  message: string
  id?: number
  leftAlign?: boolean
  secondHeader?: string
  secondDescription?: string
  footerText?: string
  messageStyle?: StyleProp<TextStyle>
  messageComponent?: JSX.Element
  textIcon?: JSX.Element
  isAllInFold?: boolean
  topUpAction?: () => void
  buyInAction?: () => void
}

export interface PokerModalCommonRef {
  show: (data: CommonModalParamsData) => void
  hide: (enableHide?: boolean, exitTable?: boolean) => void
}

enum MESSAGE_ID {
  NO_BALANCE = 299,
  NO_BALANCE_OFC = 300
}
// TODO - Refactor to make it dynamic for multiple messages and header - by Bhavya

interface ButtonData {
  label?: string
  handler?: () => void
  debounceDelay?: number
  customStyle?: StyleProp<ViewStyle>
  customTextStyle?: StyleProp<TextStyle>
}

interface SecondHeaderData {
  secondHeader?: string
  secondDescription?: string
  footerText?: string
  isVisible?: boolean
}

export interface ModalData {
  header?: string
  description?: string
  note?: string
  secondHeaderData?: SecondHeaderData
  buttons?: ButtonData[]
  descriptionAlignment?: TEXT_ALIGNMENT
  hideOnBackdropPress?: boolean
  descriptionStyle?: StyleProp<TextStyle>
  headerTextTransformNone?: boolean
  descriptionComponent?: JSX.Element | null
  descriptionIcon?: JSX.Element | null
}

export const PokerModalCommon = memo(forwardRef((props: PokerModalCommonComponentProps, ref: Ref<PokerModalCommonRef>) => {

  const store = useStores()
  const commonModalRef = useRef<SwipeModalRef>(null)

  const [modalData, setModalData] = useState<ModalData | null>(null)
  const hideOnBackdropClick = useRef<boolean>(true)

  const hide = useRef((enableHide: boolean = false, exitTable: boolean = false) => {
    if (hideOnBackdropClick.current || enableHide) commonModalRef.current?.hide()
    if (exitTable) {
      const table = store.PokerTables.activeTable as PokerTableType
      PokerGameUtils.goBackFromTable(table?.c?.gameState)
    }
  }).current

  const buyChips = useRef(async () => {
    hide()
    await delay(100)
    if (Device.isFull) {
      PokerGameUtils.handleAddCash(EVENT_INITIATIONS.GAME_TABLE)
    } else {
      store.CashierStore.claimPracticeChips()
    }
  }).current

  const setData = useRef((data: CommonModalParamsData) => {

    const result: ModalData = {
      buttons: [MESSAGE_ID.NO_BALANCE, MESSAGE_ID.NO_BALANCE_OFC].includes(data.id as MESSAGE_ID)
        ? [
          { label: Device.isFull ? 'Add Cash' : 'Claim Chips', handler: buyChips },
          { label: 'Leave seat', handler: data.leaveSeatAction }
        ]
        : data.buttons?.length ? data.buttons : data?.hideDefaultButtons ? null : [{ label: 'Okay', handler: hide }],
      description: data.message,
      header: data.id === MESSAGE_ID.NO_BALANCE ? 'Rebuy' : data.header || 'INFO',
      note: data.id === MESSAGE_ID.NO_BALANCE ? '' : data.note || '',
      descriptionAlignment: parseBool(data.leftAlign) ? TEXT_ALIGNMENT.LEFT : TEXT_ALIGNMENT.CENTER,
      secondHeaderData: {
        secondHeader: data.secondHeader || '',
        secondDescription: data.secondDescription || '',
        footerText: data.footerText || ''
      },
      descriptionStyle: data.messageStyle || {},
      descriptionComponent: data?.messageComponent || null,
      headerTextTransformNone: data?.headerTextTransformNone || false,
      descriptionIcon: data?.textIcon || null
    }

    hideOnBackdropClick.current = !(data.hideOnBackdropPress === false)

    if (!data.isAllInFold && data.id === MESSAGE_ID.NO_BALANCE) {
      result.buttons?.unshift({ label: 'Top-up', handler: data.topUpAction })
    } else if (data.id === MESSAGE_ID.NO_BALANCE_OFC && data.buyInAction) {
      result.buttons?.unshift({ label: 'Buy-in', handler: data.buyInAction })
      result.header = 'Rebuy'
    }

    if (result) {
      setModalData(result)
    }
  }).current

  const show = useRef((data: CommonModalParamsData) => {
    if (data.id === 299 && store.AppStateStore.shouldShowRGModal()) {
      GameLobbyUtils.showRGModal({ animate: true })
      return
    }

    setData(data)
  }).current

  const onModalHide = useRef(() => {
    setModalData(null)
    hideOnBackdropClick.current = true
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
      enableSwipe={hideOnBackdropClick.current}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SPRING}
      springConfig={{ mass: 0.45 }}
    >
      <View style={styles.Header} >
        <CustomFastText style={[styles.HeaderText, modalData?.headerTextTransformNone && styles.HeaderTextTransformNone]}>{modalData.header}</CustomFastText>
      </View>
      <View style={styles.ContentContainer}>
        {modalData?.descriptionComponent}
        {modalData.description && <CustomFastText style={[styles.ContentText, { textAlign: modalData.descriptionAlignment }, modalData.descriptionStyle]}>{modalData.description}</CustomFastText>}
        {modalData.secondHeaderData?.secondHeader ? <CustomFastText style={styles.SecondHeaderText}>{modalData.secondHeaderData?.secondHeader}</CustomFastText> : null}
        {modalData.secondHeaderData?.secondDescription ? <CustomFastText style={styles.SecondHeaderContentText}>{modalData.secondHeaderData?.secondDescription}</CustomFastText> : null}
        {modalData.secondHeaderData?.footerText ? <CustomFastText style={styles.SecondHeaderFooterText}>{modalData.secondHeaderData?.footerText}</CustomFastText> : null}
        {modalData?.note
          ? <View style={styles.NoteContainer}>
            <CustomFastText style={styles.NoteHeading}>Note: </CustomFastText>
            <CustomFastText style={styles.Note}>{modalData.note}</CustomFastText>
          </View>
          : null
        }
      </View>
      <View style={styles.ButtonsContainer}>
        {modalData.buttons?.length
          ? modalData.buttons?.map((item, index) => (
            <CustomTouchableOpacity
              key={`$common-modal-button-${item.label || index}`}
              style={[styles.ButtonContainer, (modalData.buttons?.length ?? 3) < 3 && styles.ButtonContainerLess, item?.customStyle]}
              onPress={item.handler}
              debounceDelay={item.debounceDelay}
            >
              <CustomFastText style={[styles.ButtonText, item?.customTextStyle]}>{item.label}</CustomFastText>
            </CustomTouchableOpacity>
          ))
          : null
        }
      </View>
    </SwipeModal>
  )
}), () => true)

PokerModalCommon.displayName = 'PokerModalCommon'
