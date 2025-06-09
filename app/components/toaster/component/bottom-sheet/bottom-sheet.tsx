import React, { useCallback, useEffect, useMemo, useRef } from 'react'
import BottomSheet, { BottomSheetBackdrop, BottomSheetProps, BottomSheetScrollView } from '@gorhom/bottom-sheet'

import { useTheme } from '@theme'
import { makeStyles } from './bottom-sheet.style'
import { ImageStyle, StyleProp, TextStyle, useWindowDimensions, View, ViewStyle } from 'react-native'
import { CustomFastText, CustomImage, CustomImageSource, CustomTouchableOpacity } from '@components'
import { AppHaptics, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { BottomSheetDefaultBackdropProps } from '@gorhom/bottom-sheet/lib/typescript/components/bottomSheetBackdrop/types'

export interface ToasterFooterButtonsInterface {
  text: string
  textStyle?: StyleProp<TextStyle>
  buttonStyle?: StyleProp<ViewStyle>
  onPress?: (...args) => void
}

export interface BottomSheetDialogProps extends BottomSheetProps {
  id?: string
  dynamicValues?: any
  header?: string
  headerStyle?: TextStyle | TextStyle[]
  message?: string
  messageStyle?: TextStyle | TextStyle[]
  imageSource?: CustomImageSource | null
  imageStyle?: ImageStyle | ImageStyle[]
  parentContainerStyle?: ViewStyle | ViewStyle[]
  contentContainerStyle?: ViewStyle | ViewStyle[]
  backdropStyle?: ViewStyle | ViewStyle[]
  appearsOnIndex?: number
  disappearsOnIndex?: number
  footerButtons?: ToasterFooterButtonsInterface[]
  CustomContent?: React.FC
  onAnimate?: FunctionType
}

interface FooterButtonProps extends ToasterFooterButtonsInterface {
  header?: string
  message?: string
  closeBottomSheet: (...args) => void
}

const FooterButton = (props: FooterButtonProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { buttonStyle, textStyle, onPress, text, closeBottomSheet, header, message } = props

  const pressData = { footer_text: text, header_text: header, message_text: message }
  const onButtonPress = () => {
    trackEventCleverTap(TRACK_EVENTS.BOTTOM_SHEET_DIALOG_FOOTER_BUTTON_PRESS, store?.AuthStore, pressData)
    if (onPress) {
      onPress()
    } else {
      closeBottomSheet()
    }
  }

  if (!text) return null

  return (
    <CustomTouchableOpacity style={[styles.FooterButton, buttonStyle]} onPress={onButtonPress}>
      <CustomFastText style={[styles.FooterText, textStyle]}>{text}</CustomFastText>
    </CustomTouchableOpacity>
  )
}

export const DefaultFooterButtons = [{ text: 'Okay' }]

export const BottomSheetDialog = (props: BottomSheetDialogProps) => {
  const { scale } = useWindowDimensions()
  const {
    id,
    header,
    message,
    imageSource,
    snapPoints = [scale > 2 ? '20%' : '25%'],
    onClose,
    parentContainerStyle,
    containerStyle,
    style,
    handleIndicatorStyle = {},
    handleStyle = {},
    contentContainerStyle = {},
    headerStyle = {},
    messageStyle = {},
    imageStyle = {},
    children,
    enableDynamicSizing = false,
    appearsOnIndex = 0,
    disappearsOnIndex = -1,
    backdropStyle,
    backgroundStyle,
    enableContentPanningGesture = true,
    enableOverDrag = true,
    enablePanDownToClose = true,
    CustomContent = null,
    footerButtons = DefaultFooterButtons,
    onChange: userOnChange
  } = props

  const memoizedSnapPoints = useMemo(() => snapPoints, [])

  const bottomSheetRef = useRef<BottomSheet>(null)
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const closeBottomSheet = useRef(() => {
    bottomSheetRef.current?.close()
  }).current

  const handleSheetChange = useCallback(
    (newIndex: number) => {
      if (newIndex !== -1){
        store.AppStateStore.onModalOpen()
      }
      if (userOnChange && typeof userOnChange === 'function') {
        userOnChange(newIndex)
      }
    },
    []
  )

  useEffect(() => {
    if (store.PokerTables.isVibrationSelected) {
      AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Success)
    }
  }, [])

  const renderBackdrop = useCallback((props: BottomSheetDefaultBackdropProps) => (
    <BottomSheetBackdrop
      {...props}
      style={[styles.BackdropStyle, backdropStyle]}
      disappearsOnIndex={disappearsOnIndex}
      appearsOnIndex={appearsOnIndex}
      onPress={closeBottomSheet}
    />
  ),
  []
  )

  const Footer = () => {
    if (!footerButtons?.length) return null
    return (
      <View style={styles.FooterContainer}>
        {footerButtons.map((footerButton, index) => (
          <FooterButton
            key={`footer-button-${id}-${index}`}
            closeBottomSheet={closeBottomSheet}
            header={header}
            message={message}
            {...footerButton}
          />
        ))}
      </View>
    )
  }

  useEffect(() => () => {
    store.AppStateStore.onModalClose()
  }, [])
  return (
    <View style={[styles.Container, parentContainerStyle]}>
      <BottomSheet
        ref={bottomSheetRef}
        {...props}
        backgroundStyle={[styles.BottomSheet, backgroundStyle]}
        handleIndicatorStyle={[styles.HandleIndicatorStyle, handleIndicatorStyle]}
        onClose={onClose}
        snapPoints={enableDynamicSizing ? [] : memoizedSnapPoints}
        enableDynamicSizing={enableDynamicSizing}
        backdropComponent={renderBackdrop}
        handleStyle={handleStyle}
        enableContentPanningGesture={enableContentPanningGesture}
        enableOverDrag={enableOverDrag}
        enablePanDownToClose={enablePanDownToClose}
        containerStyle={containerStyle}
        style={style}
        onChange={handleSheetChange}
      >
        {children || (
          <BottomSheetScrollView contentContainerStyle={contentContainerStyle}>
            <View style={styles.ContentContainer}>
              {
                CustomContent
                  ? <CustomContent/>
                  : <View style={styles.TextImageContainer}>
                    <View style={[styles.TextContainer, !imageSource && styles.OnlyTextContainer]}>
                      <CustomFastText style={[styles.Header, headerStyle]}>{header}</CustomFastText>
                      <CustomFastText style={[styles.Message, messageStyle]}>{message}</CustomFastText>
                    </View>
                    {imageSource ? <CustomImage style={[styles.SheetImage, imageStyle]} source={imageSource} contentFit={'contain'} /> : null}
                  </View>
              }
              <Footer />
            </View>
          </BottomSheetScrollView>
        )}
      </BottomSheet>
    </View>
  )
}
