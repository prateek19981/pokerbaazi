import { CustomButton, CustomImage, CustomImageSource, CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { ImageStyle } from 'react-native'
import { makeStyles } from './pt-list-info-modal.styles.ts'

interface IPtInfoModal {
  isVisible: boolean
  onModalHide: FunctionType
  headerImage: CustomImageSource
  title: string
  subtitle: string
  HeaderIconStyle?: ImageStyle
}

export const PtListInfoModal: React.FunctionComponent<IPtInfoModal> = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide, headerImage, title, subtitle, HeaderIconStyle = {} } = props

  return (
    <SwipeModal
      tag={'PtListModal'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.InfoModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.InfoDetailsContainer}>
        <CustomView style={styles.InfoHeaderRow}>
          <CustomImage style={[styles.HandCoinIcon, HeaderIconStyle]} source={headerImage} resizeMode={'contain'} />
          <CustomText style={styles.InfoTitle}>{title}</CustomText>
        </CustomView>
        <CustomView style={styles.InfoDetails}>
          <CustomText style={styles.InfoSubTitle}>{subtitle}</CustomText>
        </CustomView>
        <CustomButton title={'Okay'} type="solid" style={styles.ButtonStyle} titleStyle={styles.ButtonTextStyle} onPress={onModalHide} />
      </CustomView>
    </SwipeModal>
  )
}
