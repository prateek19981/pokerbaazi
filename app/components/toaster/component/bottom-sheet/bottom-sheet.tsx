import React, { useCallback, useEffect, useMemo, useRef } from 'react'
import BottomSheet from '@gorhom/bottom-sheet'

import { useTheme } from '@theme'
import { makeStyles } from './bottom-sheet.style'
import { ImageStyle, TextStyle, View, ViewStyle, useWindowDimensions } from 'react-native'
import { CustomImage, CustomPressable, CustomText } from '@components'
import { AppHaptics, images } from '@utils'
import { useStores } from '@models'

interface BottomSheetProps {
  header?: string
  message?: string
  image?: string
  snaps?: Array<string>
  remove?: FunctionType
  containerStyle?: ViewStyle
  indicatorStyle?: ViewStyle
  contentContainerStyle?: ViewStyle
  headerStyle?: TextStyle
  descriptionStyle?: TextStyle
  imageStyle?: ImageStyle
  children?: any
}

export const BottomSheetDialog: React.FunctionComponent<BottomSheetProps> = (props) => {
  const { scale } = useWindowDimensions()
  const {
    header,
    message,
    image,
    snaps = [scale > 2 ? '20%' : '25%'],
    remove,
    containerStyle = {},
    indicatorStyle = {},
    contentContainerStyle = {},
    headerStyle = {},
    descriptionStyle = {},
    imageStyle = {},
    children
  } = props

  const snapPoints = useMemo(() => snaps, [])

  const bottomSheetRef = useRef<BottomSheet>(null)
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const closeBottomSheet = useCallback(() => {
    bottomSheetRef.current?.close()
  }, [])

  useEffect(() => {
    if (store.PokerTables.isVibrationSelected) {
      AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Success)
    }
  }, [])

  return (
    <CustomPressable animated={false} onPress={closeBottomSheet} style={[styles.Container, containerStyle]}>
      <BottomSheet backgroundStyle={styles.BottomSheet} ref={bottomSheetRef} handleIndicatorStyle={[styles.HandleIndicatorStyle, indicatorStyle]} onClose={remove} enablePanDownToClose={true} snapPoints={snapPoints}>
        {children || (
          <View style={[styles.ContentContainer, contentContainerStyle]}>
            <View style={styles.TextContainer}>
              <CustomText style={[styles.Header, headerStyle]}>{header}</CustomText>
              <CustomText style={[styles.Message, descriptionStyle]}>{message}</CustomText>
            </View>
            <CustomImage style={[styles.SheetImage, imageStyle]} source={images[image]} />
          </View>
        )}
      </BottomSheet>
    </CustomPressable>
  )
}
