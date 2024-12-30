import { getImage } from '@assets'
import { CustomButton, CustomImage, CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './no-withdraw-streak-info-modal.styles.ts'

interface IPtInfoModal {
  isVisible: boolean
  onModalHide: FunctionType
}

export const PtNoWithdrawStreakInfoModal: React.FunctionComponent<IPtInfoModal> = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide } = props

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
          <CustomImage style={styles.InfoIcon} source={getImage('image_fire_icon')} resizeMode={'contain'} />
          <CustomText style={styles.InfoTitle}>{'No Withdrawal Streak'}</CustomText>
        </CustomView>
        <CustomView style={styles.InfoDetails}>
          <CustomView style={styles.InfoDetailsRow}>
            <CustomText style={styles.InfoSubTitle}>{'Maintain a ‘No Withdrawal Streak’ during active missions. Withdrawing any amount will reset your coins and hands balance.'}</CustomText>
          </CustomView>
        </CustomView>
        <CustomButton title={'Okay'} type="solid" style={styles.ButtonStyle} titleStyle={styles.ButtonTextStyle} onPress={onModalHide} />
      </CustomView>
    </SwipeModal>
  )
}
