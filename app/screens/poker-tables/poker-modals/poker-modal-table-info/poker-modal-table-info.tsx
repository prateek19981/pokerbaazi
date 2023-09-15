import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomImageBackground, CustomPressable, CustomText, ModalType, SwipeModal } from '@components'

import { styles } from './poker-modal-table-info.styles'
import { ModalAnimation } from '@baazi-games/rn-components-swipe-modal'

interface PokerModalTableInfoComponentProps {

}

const initialModalData = {
  header: '',
  description: [],
  note: '',
  loaded: false,
  buttons: [],
  headerBackground: '',
  imageWidth: 50,
  imageHeight: 50,
  imageRatio: 1,
}

export const PokerModalTableInfo = memo(forwardRef((props: PokerModalTableInfoComponentProps, ref) => {

  const infoModalRef = useRef(null)
  const [modalData, setModalData] = useState(initialModalData)

  const hide = useRef(() => {
    infoModalRef.current?.hide()
  }).current

  const onHide = useRef(() => {
    setModalData(initialModalData)
  }).current

  const setData = useRef((data) => {
    data = {
      header: data.header || 'Info',
      description: data.message || [],
      note: data.note || '',
      headerBackground: data.headerBackground || '',
      buttons: data.buttons?.length ? data.buttons : [{ label: 'Okay', handler: hide }],
      imageWidth: data.imageWidth || 50,
      imageHeight: data.imageHeight || 50,
      imageRatio: data.imageRatio || 1,
      loaded: true
    }

    setModalData(data)
  }).current

  const show = useRef((data) => {
    setData(data)
    infoModalRef?.current && infoModalRef?.current?.show()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <SwipeModal
      ref={infoModalRef}
      tag={'PokerModalTableInfo'}
      onBackdropPress={hide}
      onModalHide={onHide}
      showHeader={false}
      renderContent={modalData?.loaded}
      lazy={true}
      contentContainerStyle={styles.Container}
      containerStyle={styles.ModalContainer}
      modalStyle={styles.Modal}
      enableSwipe={true}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SPRING}
      springConfig={{ mass: 0.45 }}
    >
      <View>
        { modalData.headerBackground
          ? <CustomImageBackground source={modalData.headerBackground} style={styles.Header}>
              <CustomText style={styles.HeaderText}>{modalData.header}</CustomText>
            </CustomImageBackground>
          : <View style={styles.Header} >
              <CustomText style={styles.HeaderText}>{modalData.header}</CustomText>
            </View>
        }
        <View style={styles.Description}>
          {modalData?.description?.map(({ image, text }) =>
            <View key={text} style={styles.ContentContainer}>
              <CustomImage source={image} width={modalData.imageWidth} height={modalData.imageHeight} style={styles.Image} />
              <CustomText style={[styles.ContentText, { flex: modalData.imageRatio }]} >{text}</CustomText>
            </View>
          )}
        </View>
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
              <CustomPressable
                key={index}
                style={[styles.ButtonContainer, item?.customStyle]}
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
      </View>
    </SwipeModal>
  )
}), () => true)
