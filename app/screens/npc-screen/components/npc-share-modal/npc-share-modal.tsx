import {
  CustomText,
  CustomView,
  SwipeModal,
  ModalType,
  ModalAnimation,
  CustomButton,
  CustomImage,
  IconAvatar,
  GradientText
} from '@components'
import React, { useState } from 'react'
import { getAvatarIcon, getImage } from '@assets'
import { makeStyles } from './npc-share-modal.styles'
import { colors } from '@theme'

export const NpcShareModal: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true)
  const onModalHide = (): void => {
    setIsVisible(true)
  }

  const styles = makeStyles(colors)
  const { username, location, goldMedal, silverMedal, bronzeMedal } = {
    username: 'Diwakar_Mongaaaaaa94',
    location: 'Delhi',
    goldMedal: 60,
    silverMedal: 20,
    bronzeMedal: 19
  }

  return (
    <SwipeModal
      tag={'ClaimDialog'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      animationOffset={-500}
      showHeader={false}
      onModalClosing={onModalHide}
      enableSwipe={false}
      containerStyle={styles.InfoModalContainer}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SLIDE}
    >
      <CustomView style={styles.MainContainer}>
        <GradientText style={styles.HeaderText} gradientColors={['#B68E4A', '#FFD599', '#B68E4A']}>
          <CustomText>Cheer for your State Player</CustomText>
        </GradientText>
        <CustomView style={styles.MiddleContainer}>
          <IconAvatar icon={getAvatarIcon('')} style={styles.Avatar} showRing={true} />
          <CustomText style={styles.UserNameText}>{username}</CustomText>
          <CustomText style={styles.LocationText}>{location}</CustomText>
          <CustomView style={styles.MedalWrapper}>
            <CustomView style={styles.MedalWrapper}>
              <CustomImage source={getImage('image_gold_medal')} style={styles.MedalIcon} />
              <CustomText style={styles.MedalText}>{goldMedal}</CustomText>
            </CustomView>
            <CustomView style={styles.MedalWrapper}>
              <CustomImage source={getImage('image_silver_medal')} style={styles.MedalIcon} />
              <CustomText style={styles.MedalText}>{silverMedal}</CustomText>
            </CustomView>
            <CustomView style={styles.MedalWrapper}>
              <CustomImage source={getImage('image_bronze_medal')} style={styles.MedalIcon} />
              <CustomText style={styles.MedalText}>{bronzeMedal}</CustomText>
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomButton title={'Share'} titleStyle={styles.ButtonTitle} containerStyle={styles.ButtonContainer} />
      </CustomView>
    </SwipeModal>
  )
}
