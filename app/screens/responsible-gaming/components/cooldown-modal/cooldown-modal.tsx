import { getImage } from '@assets'
import { CustomButton, CustomImage, CustomText, CustomView, SwipeModal } from '@components'
import React from 'react'
import RgTimer from '../rg-timer/rg-timer.tsx'
import { styles } from './cooldown-modal.style'

interface ICooldownModal {
  isVisible: boolean
  onModalHide: FunctionType
  cooldownDate: string
  timerEndHandler: FunctionType
}

export const CooldownModal: React.FunctionComponent<ICooldownModal> = (props) => {
  const { isVisible, onModalHide, cooldownDate, timerEndHandler } = props

  return (
    <SwipeModal
      tag={'ClaimDialog'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      animationOffset={-500}
      showHeader={false}
      onModalClosing={onModalHide}
      containerStyle={styles.InfoModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.MainContainer}>
        <CustomView style={styles.HeaderContainer}>
          <CustomImage source={getImage('clock')} style={styles.icon} />
          <CustomView>
            <CustomText style={styles.HeaderText}>Cooldown Period</CustomText>
            <RgTimer cooldownDate={cooldownDate} timerEndHandler={timerEndHandler} screenId="CooldownModal" />
          </CustomView>
        </CustomView>
        <CustomView style={styles.PointsContainer}>
          <CustomText style={styles.InfoHeader}>What is Cooldown Period?</CustomText>
          <CustomText style={styles.InfoText}>Cooldown period refers to a duration during which you cannot increase your limits.</CustomText>
        </CustomView>
        <CustomButton title={'Okay'} containerStyle={styles.ButtonContainer} titleStyle={styles.ButtonText} onPress={onModalHide} />
      </CustomView>
    </SwipeModal>
  )
}
