import { CustomButton, CustomImage, CustomImageSource, CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './pt-unlock-reward-info-modal.styles.ts'
import { getImage } from '@assets'

interface IPtInfoModal {
  isVisible: boolean
  onModalHide: FunctionType
}

export const PtUnlockRewardInfoModal: React.FunctionComponent<IPtInfoModal> = (props) => {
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
          <CustomImage style={styles.InfoIcon} source={getImage('image_question_mark_circle')} resizeMode={'contain'} />
          <CustomText style={styles.InfoTitle}>{'Earn and Claim'}</CustomText>
        </CustomView>
        <CustomView style={styles.InfoDetails}>
          <CustomView style={styles.InfoDetailsRow}>
            <CustomView style={styles.Flex1}>
              <CustomView style={styles.Row}>
                <CustomText style={styles.InfoDetailsTitle}>{'• '}</CustomText>
                <CustomText style={styles.InfoDetailsTitle}>{'Use the earned coins and hands played to claim rewards'}</CustomText>
              </CustomView>
            </CustomView>
          </CustomView>
          <CustomView style={styles.InfoDetailsRow}>
            <CustomView style={styles.Flex1}>
              <CustomView style={styles.Row}>
                <CustomText style={styles.InfoDetailsTitle}>{'• '}</CustomText>
                <CustomText style={styles.InfoDetailsTitle}>{'Unclaimed rewards will be auto credited when the mission expires based on your current coins and hands played balance.'}</CustomText>
              </CustomView>
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomButton title={'Okay'} type="solid" style={styles.ButtonStyle} titleStyle={styles.ButtonTextStyle} onPress={onModalHide} />
      </CustomView>
    </SwipeModal>
  )
}
