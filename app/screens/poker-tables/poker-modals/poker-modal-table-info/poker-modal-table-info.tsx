import React, { JSX, Ref, forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { StyleProp, TextStyle, ViewStyle } from 'react-native'

import { CustomFastText, CustomImage, CustomImageBackground, CustomImageSource, CustomPressable, CustomView, Icon, ModalType, SwipeModal } from '@components'

import { styles } from './poker-modal-table-info.styles'
import { ModalAnimation, SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import { colors } from '@theme'

export interface TableInfoDescritptionInterface {
  image?: CustomImageSource | null
  header?: string
  text?: string
  imageHeight?: number
  imageWidth?: number
  TextComponent?: () => JSX.Element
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
  configureButton?: TableInfoButtonInterface | null
  headerBackground: CustomImageSource | null
  imageWidth: number
  imageHeight: number
  imageRatio: number
  subHeaderText?: string
  subFooterText?: string
  SubHeaderComponent: () => JSX.Element
  SubFooterComponent: () => JSX.Element
}

export interface PokerModalTableInfoRef {
  show: (data: TableInfoDataInterface) => void
  hide: () => void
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
  configureButton: null,
  headerBackground: null,
  imageWidth: 50,
  imageHeight: 50,
  imageRatio: 1,
  subHeaderText: '',
  subFooterText: '',
  SubHeaderComponent: () => <></>,
  SubFooterComponent: () => <></>
}

export const PokerModalTableInfo = memo(forwardRef((_props, ref: Ref<PokerModalTableInfoRef>) => {

  const infoModalRef = useRef<SwipeModalRef>(null)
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
      headerBackground: data.headerBackground || null,
      buttons: data.buttons?.length ? data.buttons : [{ label: 'Okay', handler: hide }],
      configureButton: data.configureButton || null,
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

  const SubHeader = (): JSX.Element | null => {
    if (modalData.SubHeaderComponent) {
      const SubHeaderComponent = modalData.SubHeaderComponent || <></>
      return <SubHeaderComponent />
    } else if (modalData.subHeaderText) {
      return <CustomFastText style={styles.SubHeaderText}>{modalData.subHeaderText}</CustomFastText>
    }
    return null
  }

  const SubFooter = (): JSX.Element | null => {
    if (modalData.SubFooterComponent) {
      const SubFooterComponent = modalData.SubFooterComponent
      return <SubFooterComponent />
    }
    else if (modalData.subFooterText) {
      return <CustomFastText style={styles.SubFooterText}>{modalData.subFooterText}</CustomFastText>
    }
    return null
  }

  const DescriptionComponent = (props: TableInfoDescritptionInterface): JSX.Element => {
    const { text, image, imageHeight, imageWidth, header, TextComponent } = props

    return (
      <CustomView key={text} style={styles.ContentContainer}>
        {image ? <CustomImage source={image} style={[styles.Image, { height: imageHeight || modalData.imageHeight, width: imageWidth || modalData.imageWidth }]} contentFit={'contain'} /> : null}
        <CustomView style={styles.ContentDescription}>
          {header ? <CustomFastText style={[styles.ContentText, styles.ContentHeader]}>{header}</CustomFastText> : null}
          {TextComponent ? <TextComponent /> : <CustomFastText style={styles.ContentText} >{text}</CustomFastText>}
        </CustomView>
      </CustomView>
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
      <CustomView>
        {modalData.headerBackground
          ? <CustomImageBackground source={modalData.headerBackground} style={styles.Header}>
            <CustomFastText style={styles.HeaderText}>{modalData.header}</CustomFastText>
          </CustomImageBackground>
          : <CustomView style={[styles.Header, modalData.headerStyle]}>
            <CustomFastText style={styles.HeaderText}>{modalData.header}</CustomFastText>
          </CustomView>
        }
        <SubHeader />
        <CustomView style={styles.ModalContentContainer}>
          <CustomView style={styles.Description}>
            {modalData?.description?.map((descriptionItem, index) =>
              <DescriptionComponent key={`desc-item-${index}-${descriptionItem.text}`} {...descriptionItem} />
            )}
          </CustomView>
          <SubFooter />
          {modalData?.note
            ? <CustomView style={[styles.NoteContainer, modalData.noteContainerStyle]}>
              <CustomFastText style={styles.NoteHeading}>Note: </CustomFastText>
              {modalData.isMultipleNotes
                ? (
                  <CustomView style={styles.MultipleNotesContainer}>
                    {notesList.map((item, index) => (
                      <CustomView key={index} style={styles.SingleBulletAndNoteContainer}>
                        <CustomFastText style={styles.Bullet}>•</CustomFastText>
                        <CustomFastText style={styles.Note}>{item}</CustomFastText>
                      </CustomView>
                    ))}
                  </CustomView>
                )
                : (
                  <CustomView style={styles.SingleNoteContainer}>
                    <CustomFastText style={styles.Note}>{modalData.note}</CustomFastText>
                  </CustomView>
                )
              }
            </CustomView>
            : null
          }
        </CustomView>
        {modalData.configureButton
          ? <CustomPressable
            style={styles.ConfigureButton}
            onPress={modalData.configureButton.handler}
            useRn={true}
            debounceDelay={modalData.configureButton.debounceDelay}
          >
            <CustomFastText style={[styles.ConfigureButtonText, modalData.configureButton?.customTextStyle]}>{modalData.configureButton.label}</CustomFastText>
            <Icon name={'ios-arrow-forward'} color={colors.palette.white06} size={16} />
          </CustomPressable>
          : null}
        <CustomView style={styles.ButtonsContainer}>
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
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
}), () => true)

PokerModalTableInfo.displayName = 'PokerModalTableInfo'
