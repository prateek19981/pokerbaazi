import { CustomButton, CustomImage, CustomImageSource, CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './pt-info-modal.styles.ts'
import { getImage } from '@assets'

interface IPtInfoModal {
  isVisible: boolean
  onModalHide: FunctionType
  headerImage?: CustomImageSource
}

const PtInfoModal: React.FunctionComponent<IPtInfoModal> = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide, headerImage } = props

  return (
    <SwipeModal
      tag={'PtInfoModal'}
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
          <CustomImage style={styles.InfoIcon} source={getImage('image_trophy_icon')} resizeMode={'contain'} />
          <CustomText style={styles.InfoTitle}>{'Earn and Claim'}</CustomText>
        </CustomView>
        <CustomView style={styles.InfoDetails}>
          <CustomView style={styles.InfoDetailsRow}>
            <CustomView style={styles.IconContainer}>
              <CustomImage style={styles.CoinsIcon} source={getImage('coin_balance')} resizeMode={'contain'} />
            </CustomView>
            <CustomView style={styles.Flex1}>
              <CustomText style={styles.InfoDetailsTitle}>{'Coins'}</CustomText>
              <CustomText style={styles.InfoSubTitle}>{'Coins are currency that can be earned by playing cash games and generating rake.'}</CustomText>
            </CustomView>
          </CustomView>
          <CustomView style={styles.InfoDetailsRow}>
            <CustomView style={styles.IconContainer}>
              <CustomImage style={styles.HandsIcon} source={getImage('image_hands_icon')} resizeMode={'contain'} />
            </CustomView>
            <CustomView style={styles.Flex1}>
              <CustomText style={styles.InfoDetailsTitle}>{'Hands'}</CustomText>
              <CustomText style={styles.InfoSubTitle}>{'All cash game hands at eligible stakes where you have contributed to the pot pre-flop, either through an action or by paying the blinds, will be included here.\nHands will not be counted for OFP Tables.'}</CustomText>
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomButton title={'Okay'} type="solid" style={styles.ButtonStyle} titleStyle={styles.ButtonTextStyle} onPress={onModalHide} />
      </CustomView>
    </SwipeModal>
  )
}

export default PtInfoModal
