import { CustomButton, CustomImage, CustomImageSource, CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './pt-rewards-modal.styles.ts'
import { getImage } from '@assets'

interface IPtInfoModal {
  isVisible: boolean
  onModalHide: FunctionType
  headerImage?: CustomImageSource
}

const PtRewardsModal: React.FunctionComponent<IPtInfoModal> = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide, headerImage } = props

  return (
    <SwipeModal
      tag={'PtRewardsModal'}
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
          <CustomText style={styles.InfoTitle}>{'Achieve Missions, Earn Rewards'}</CustomText>
        </CustomView>
        <CustomView style={styles.InfoDetails}>
          <CustomView style={styles.InfoDetailsRow}>
            <CustomView style={styles.IconContainer}>
              <CustomImage style={styles.PTArrowIcon} source={getImage('image_pt_arrow_icon')} resizeMode={'contain'} />
            </CustomView>
            <CustomText style={styles.InfoSubTitle}>{'Complete missions within the allotted time.'}</CustomText>
          </CustomView>
          <CustomView style={styles.InfoDetailsRow}>
            <CustomView style={styles.IconContainer}>
              <CustomImage style={styles.HandCoinIcon} source={getImage('image_hand_coin_icon')} resizeMode={'contain'} />
            </CustomView>
            <CustomText style={styles.InfoSubTitle}>{'Play Cash Games to increase hands played & coins.'}</CustomText>
          </CustomView>
          <CustomView style={styles.InfoDetailsRow}>
            <CustomView style={styles.IconContainer}>
              <CustomImage style={styles.CashMoneyIcon} source={getImage('image_cash_money_rupees')} resizeMode={'contain'} />
            </CustomView>
            <CustomText style={styles.InfoSubTitle}>{'Use the earned coins and hands played to claim rewards.'}</CustomText>
          </CustomView>
        </CustomView>
        <CustomButton title={'Okay'} type="solid" style={styles.ButtonStyle} titleStyle={styles.ButtonTextStyle} onPress={onModalHide} />
      </CustomView>
    </SwipeModal>
  )
}

export default PtRewardsModal
