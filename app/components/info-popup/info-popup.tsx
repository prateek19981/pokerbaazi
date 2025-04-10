import { BottomSheetScrollView } from '@gorhom/bottom-sheet'
import { StoreRef } from '@models'
import { colors, darkColors, pokerTableLightColors } from '@theme'
import React, { FC, memo } from 'react'
import { StyleProp, TextStyle, View, ViewStyle } from 'react-native'
import { CustomFastText, CustomTouchableOpacity } from '../custom-native-components'
import { BottomSheetDialogProps } from '../toaster/component/bottom-sheet/bottom-sheet'
import { makeStyles } from './info-popup.styles'

const getBottomSheetData = (isDark: boolean = true): BottomSheetDialogProps => {
  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)
  return {
    header: '',
    message: '',
    children: null,
    enableDynamicSizing: true,
    snapPoints: [],
    handleIndicatorStyle: styles.BottomSheetHandleIndicatorStyle,
    backgroundStyle: styles.BottomSheetBackgroundStyle,
    animationConfigs: { duration: 300 },
    containerStyle: styles.BottomSheetContainerStyle,
    handleComponent: null
  } as BottomSheetDialogProps
}

interface IStatsHeader {
  headerText: string
  isDark?: boolean
}

const StatsHeaderComponent: FC<IStatsHeader> = (props) => {
  const { isDark = true, headerText = '' } = props
  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)
  return (
    <View style={styles.HeaderContainer}>
      <CustomFastText style={styles.HeaderText}>{headerText}</CustomFastText>
    </View>
  )
}

export interface IInfoPopupButton {
  title: string
  titleStyle?: StyleProp<TextStyle>
  buttonStyle?: StyleProp<ViewStyle>
  onPress?: () => void
}

interface IInfoPopupProps {
  isDark?: boolean
  headerText?: string
  Content: FC
  buttons?: IInfoPopupButton[]
}

const InfoPopup = memo((props: IInfoPopupProps) => {
  const { isDark = true, headerText = '', Content, buttons = [] } = props

  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)

  return (
    <BottomSheetScrollView style={styles.ParentContainer} contentContainerStyle={styles.ParentContentContainer}>
      {headerText ? <StatsHeaderComponent headerText={headerText} isDark={isDark} /> : null}
      <View style={styles.Container}>{Content ? <Content /> : null}</View>
      {buttons?.length
        ? (
          <View style={styles.ButtonsContainer}>
            {buttons.map((button: IInfoPopupButton, index) => (
              <CustomTouchableOpacity style={[styles.InfoButton, button?.buttonStyle]} disabled={!button.onPress} key={`info-popup-button-${button?.title}-${index}`} onPress={button?.onPress}>
                <CustomFastText style={[styles.ButtonText, button?.titleStyle]}>{button?.title}</CustomFastText>
              </CustomTouchableOpacity>
            ))}
          </View>
        )
        : null}
    </BottomSheetScrollView>
  )
})

export const onPressInfo = (Content: FC, isDark: boolean = true, headerText: string = '', id?: string, buttons?: IInfoPopupButton[]): void => {
  const children = <InfoPopup isDark={isDark} headerText={headerText} Content={Content} buttons={buttons || []} />
  const data: BottomSheetDialogProps = { children }
  const bottomSheetData = getBottomSheetData(isDark)
  StoreRef.store?.ToasterStore.showBottomSheetDialog({ ...bottomSheetData, id, ...data })
}
