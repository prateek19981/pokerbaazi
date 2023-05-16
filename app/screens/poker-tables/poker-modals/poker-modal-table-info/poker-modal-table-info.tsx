import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomGradient, CustomImage, CustomImageBackground, CustomPressable, CustomText, ModalType, SwipeModal } from '@components'

import { styles } from './poker-modal-table-info.styles'
import { PokerTableState } from '../../poker-table-main/poker-table-main-state.props'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { colors } from '@theme'

interface PokerModalTableInfoComponentProps {
  state?: PokerTableState
  tableIndex?: number
  table?: PokerTableView
}

const initialModalData = {
  header: '',
  description: [],
  note: ''
}

export const PokerModalTableInfo = memo(forwardRef((props: PokerModalTableInfoComponentProps, ref) => {

  const [buttons, setButtons] = useState([])
  const [background, setBackground] = useState('')
  const [imageWidth, setWidth] = useState(50)
  const [imageHeight, setHeight] = useState(50)
  const [imageRatio, setRatio] = useState(1)

  const infoModalRef = useRef(null)
  const [modalData, setModalData] = useState(initialModalData)

  const hide = useRef(() => {
    infoModalRef.current?.hide()
  }).current

  const setData = useRef((data) => {
    data = {
      buttons: data.buttons?.length ? data.buttons : [{ label: 'Okay', handler: hide }],
      description: data.message,
      header: data.header || 'Info',
      secondDescription: data.secondDescription,
      footerText: data.footerText,
      leftAlign: data.leftAlign || false,
      note: data.note || '',
      headerBackground: data.headerBackground || '',
      imageWidth: data.imageWidth || 50,
      imageHeight: data.imageHeight || 50,
      imageRatio: data.imageRatio || 1
    }

    setModalData({ header: data.header || '', description: data.description || '', note: data.note || '' })

    setBackground(data.headerBackground)
    setButtons(data.buttons)
    setWidth(data.imageWidth)
    setHeight(data.imageHeight)
    setRatio(data.imageRatio)
  }).current

  const show = useRef((data) => {
    setData(data)
    infoModalRef?.current && infoModalRef.current.show()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <SwipeModal
      ref={infoModalRef}
      tag={'PokerModalTableInfo'}
      onBackdropPress={hide}
      onModalHide={hide}
      showHeader={false}
      contentContainerStyle={styles.Container}
      modalStyle={styles.Modal}
      modalType={ModalType.REANIMATED}
    >
      <CustomGradient colors={[colors.palette.black2F, colors.palette.grey11]} >
        {
          background ? <CustomImageBackground source={background} style={styles.Header}>
            <CustomText style={styles.HeaderText}>{modalData.header}</CustomText>
          </CustomImageBackground>
            : <CustomGradient colors={[colors.palette.orange25, colors.palette.orangeE8]} useAngle={true} angle={90} style={styles.Header} >
            <CustomText style={styles.HeaderText}>{modalData.header}</CustomText>
          </CustomGradient>
        }
        <View style={styles.Description}>
        {modalData?.description?.map(({ image, text }) =>
        <View key={text} style={styles.ContentContainer}>
          <CustomImage source={image} width={imageWidth} height={imageHeight} style={styles.Image} />
          <CustomText style={[styles.ContentText, { flex: imageRatio }]} >{text}</CustomText>
        </View>
        )}
        </View>
        {modalData?.note && <View style={styles.NoteContainer}>
          <CustomText style={styles.NoteHeading}>Note: </CustomText>
          <CustomText style={styles.Note}>{modalData.note}</CustomText>
          </View>}
        <View style={styles.ButtonsContainer}>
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
      </CustomGradient>

    </SwipeModal>
  )
}),
() => true
)
