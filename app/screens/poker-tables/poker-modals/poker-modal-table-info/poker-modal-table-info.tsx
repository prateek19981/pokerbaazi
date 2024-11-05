import React, { Ref, forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { StyleProp, TextStyle, View, ViewStyle } from 'react-native'

import { CustomFastText, CustomImage, CustomImageBackground, CustomPressable, CustomView, ModalType, SwipeModal } from '@components'

import { styles } from './poker-modal-table-info.styles'
import { ModalAnimation } from '@baazi-games/rn-components-swipe-modal'

export interface PokerModalTableInfoRef {
  show: (data: TableInfoDataInterface) => void
  hide: () => void
}

export interface TableInfoDescritptionInterface {
  image?: any
  header?: string
  text?: string
  TextComponent?: any
}

export interface TableInfoButtonInterface {
  label: string
  handler: FunctionType
  customStyle?: StyleProp<ViewStyle>
  customTextStyle?: StyleProp<TextStyle>
  debounceDelay?: number
}

export interface TableInfoDataInterface {
  header: string
  headerStyle?: StyleProp<ViewStyle>
  description: TableInfoDescritptionInterface[]
  isMultipleNotes?: boolean
  note?: string
  noteContainerStyle?: StyleProp<ViewStyle>
  loaded?: boolean
  buttons: TableInfoButtonInterface[]
  headerBackground: any
  imageWidth: number
  imageHeight: number
  imageRatio: number
  subHeaderText?: string
  subFooterText?: string
  SubHeaderComponent?: any
  SubFooterComponent?: any
}

const initialModalData: TableInfoDataInterface = {
  header: '',
  headerStyle: {},
  description: [],
  isMultipleNotes: false,
  note: '',
  noteContainerStyle: {},
  loaded: false,
  buttons: [],
  headerBackground: '',
  imageWidth: 50,
  imageHeight: 50,
  imageRatio: 1,
  subHeaderText: '',
  subFooterText: '',
  SubHeaderComponent: null,
  SubFooterComponent: null
}

export const PokerModalTableInfo = memo(forwardRef((props, ref: Ref<PokerModalTableInfoRef>) => {

  const infoModalRef = useRef(null)
  const [modalData, setModalData] = useState<TableInfoDataInterface>(initialModalData)

  const hide = useRef(() => {
    infoModalRef.current?.hide()
  }).current

  const onHide = useRef(() => {
    setModalData(initialModalData)
  }).current

  const show = useRef((data: TableInfoDataInterface) => {
    data = {
      header: data.header || 'Info',
      description: data.description || [],
      isMultipleNotes: data.isMultipleNotes || false,
      note: data.note || '',
      headerBackground: data.headerBackground || '',
      buttons: data.buttons?.length ? data.buttons : [{ label: 'Okay', handler: hide }],
      imageWidth: data.imageWidth || 50,
      imageHeight: data.imageHeight || 50,
      imageRatio: data.imageRatio || 1,
      loaded: true,
      headerStyle: data.headerStyle || {},
      noteContainerStyle: data.noteContainerStyle || {},
      subHeaderText: data.subHeaderText || '',
      subFooterText: data.subFooterText || '',
      SubHeaderComponent: data.SubHeaderComponent || null,
      SubFooterComponent: data.SubFooterComponent || null
    }

    setModalData(data)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const SubHeader = (): React.JSX.Element | null => {
    if (modalData.SubHeaderComponent) {
      const SubHeaderComponent = modalData.SubHeaderComponent
      return <SubHeaderComponent />
    }
    else if (modalData.subHeaderText) {
      return <CustomFastText style={styles.SubHeaderText}>{modalData.subHeaderText}</CustomFastText>
    }
    return null
  }

  const SubFooter = (): React.JSX.Element | null => {
    if (modalData.SubFooterComponent) {
      const SubFooterComponent = modalData.SubFooterComponent
      return <SubFooterComponent />
    }
    else if (modalData.subFooterText) {
      return <CustomFastText style={styles.SubFooterText}>{modalData.subFooterText}</CustomFastText>
    }
    return null
  }

  const DescriptionComponent = (props: TableInfoDescritptionInterface) => {
    const { text, image, header, TextComponent } = props

    return (
      <View key={text} style={styles.ContentContainer}>
        {image ? <CustomImage source={image} width={modalData.imageWidth} height={modalData.imageHeight} style={styles.Image} contentFit={'contain'} /> : <CustomView style={[styles.Image, { height: modalData.imageHeight, width: modalData.imageWidth }]} />}
        <CustomView style={styles.ContentDescription}>
          {header ? <CustomFastText style={[styles.ContentText, styles.ContentHeader]} >{header}</CustomFastText> : null}
          {TextComponent ? <TextComponent /> : <CustomFastText style={styles.ContentText} >{text}</CustomFastText>}
        </CustomView>
      </View>
    )
  }

  if (!modalData.loaded) {
    return null
  }

  const notesList = modalData.note ? modalData.note?.split('\n').map(point => point.trim().replace(/^•\s*/, '')) : []

  return (
    <SwipeModal
      isVisible={true}
      ref={infoModalRef}
      tag={'PokerModalTableInfo'}
      onBackdropPress={hide}
      onModalHide={onHide}
      showHeader={false}
      contentContainerStyle={styles.Container}
      containerStyle={styles.ModalContainer}
      modalStyle={styles.Modal}
      enableSwipe={true}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SPRING}
      springConfig={{ mass: 0.45 }}
    >
      <View>
        {modalData.headerBackground
          ? <CustomImageBackground source={modalData.headerBackground} style={styles.Header}>
            <CustomFastText style={styles.HeaderText}>{modalData.header}</CustomFastText>
          </CustomImageBackground>
          : <View style={[styles.Header, modalData.headerStyle]} >
            <CustomFastText style={styles.HeaderText}>{modalData.header}</CustomFastText>
          </View>
        }
        <SubHeader />
        <View style={styles.Description}>
          {modalData?.description?.map((descriptionItem, index) =>
            <DescriptionComponent key={`desc-item-${index}-${descriptionItem.text}`} {...descriptionItem} />
          )}
        </View>
        <SubFooter />
        {modalData?.note
          ? <View style={[styles.NoteContainer, modalData.noteContainerStyle]}>
            <CustomFastText style={styles.NoteHeading}>Note: </CustomFastText>
            {modalData.isMultipleNotes
              ? (
                <View style={styles.MultipleNotesContainer}>
                  {notesList.map((item, index) => (
                    <View key={index} style={styles.SingleBulletAndNoteContainer}>
                      <CustomFastText style={styles.Bullet}>•</CustomFastText>
                      <CustomFastText style={styles.Note}>{item}</CustomFastText>
                    </View>
                  ))}
                </View>
              )
              : (
                <CustomFastText style={styles.Note}>{modalData.note}</CustomFastText>
              )
            }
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
                <CustomFastText style={[styles.ButtonText, item?.customTextStyle]}>{item.label}</CustomFastText>
              </CustomPressable>
            ))
            : null
          }
        </View>
      </View>
    </SwipeModal>
  )
}), () => true)

PokerModalTableInfo.displayName = 'PokerModalTableInfo'