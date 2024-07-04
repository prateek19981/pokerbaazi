import { observer } from 'mobx-react-lite'
import React from 'react'

import { CustomButton, CustomImage, CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { getImage } from '@assets'
import { makeStyles } from './ofc-reward-info.styles'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

interface OfcRewardInfoDialogProps {
  isVisible: boolean
  onModalHide: FunctionType
}
export const OfcRewardInfoDialog: React.FunctionComponent<OfcRewardInfoDialogProps> = observer((props) => {
  const store = useStores()
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide } = props
  const handleContinue = () => {
    onModalHide()
    trackEventCleverTap(TRACK_EVENTS.OFCM_BS_UNDERSTOOD_CLICKED, store.AuthStore, {}, true, true)
  }
  return (
    <SwipeModal
      tag={'InfoDialog'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalClosing={onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.InfoModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.InfoMainContainer}>
        <CustomView style={styles.HeaderContainer}>
          <CustomView style={styles.Dragger} />
          <CustomView style={styles.InfoHeadingTextContainer}>
            <CustomText style={styles.InfoHeadingText}>{'What is OFP Rewards?'}</CustomText>
          </CustomView>
        </CustomView>

        <CustomView style={styles.InfoSubContainer}>
          <CustomView style={styles.InfoBlock}>
            <CustomView style={styles.IconContainer}>
              <CustomImage source={getImage('image_rupee_coin')} style={styles.Icon} />
            </CustomView>
            <CustomView style={styles.InfoDetail}>
              <CustomText style={styles.InfoDetailText}>{'Play OFP and earn coins equivalent to rake you have generated'}</CustomText>
            </CustomView>
          </CustomView>
          <CustomView style={styles.InfoBlock}>
            <CustomView style={styles.IconContainer}>
              <CustomImage source={getImage('image_pineapple_card')} style={styles.Icon} />
            </CustomView>
            <CustomView style={styles.InfoDetail}>
              <CustomText style={styles.InfoDetailText}>{'Unlock rewards as you earn coins'}</CustomText>
            </CustomView>
          </CustomView>
          <CustomView style={styles.InfoBlock}>
            <CustomView style={styles.IconContainer}>
              <CustomImage source={getImage('image_rupee_box')} style={styles.Icon} />
            </CustomView>
            <CustomView style={styles.InfoDetail}>
              <CustomText style={styles.InfoDetailText}>{'Redeem your cashback instantly or try to achieve a higher target!'}</CustomText>
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomView style={styles.ButtonWrapper}>
          <CustomButton
            onPress={handleContinue}
            containerStyle={styles.UnderstoodButton}
            title={'Understood'}
            titleStyle={styles.ButtonText}
          />
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
})
