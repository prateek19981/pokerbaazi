import React, { forwardRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomImageBackground, CardView, CustomTouchableButton, SwipeModal, CustomText } from '@components'
import { images } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'

import { onShare } from '../share/share'

import { EarnMoreModalProps } from './earn-more-modal.props'
import { styles } from './earn-more-modal.styles'

const EarnMoreModal = observer(forwardRef((props: EarnMoreModalProps, ref) => {
  const { hideEarnMoreModal, onTabChange } = props
  const store = useStores()
  const { referralCode } = store.ReferralStore

  return (
      <SwipeModal
        tag={'RAFEarnMoreModal'}
        ref={ref}
        onBackdropPress={hideEarnMoreModal}
        onModalHide={hideEarnMoreModal}
        showHeader={false}
        animationOffset={-500}
        containerStyle={styles.Modal}
      >
        <View style={styles.ModalContainer}>
          {referralCode.friendsInvited > 0 && (
            <CardView style={styles.ModalCard}>
              <CustomImageBackground source={images['image_refer_nudge_illustration']} style={styles.ModalImage}>
                <CustomTouchableButton viewStyle={styles.ModalNudgeButton} onPress={() => onTabChange('Friends')}>
                  <CustomText style={styles.ButtonText}>{translate('inviteAndEarn.earnMore.pokeFriendButton')}</CustomText>
                </CustomTouchableButton>
              </CustomImageBackground>
            </CardView>
          )}
          <CardView style={styles.ModalCard}>
            <CustomImageBackground source={images['image_refer_invite_illustration']} style={styles.ModalImage}>
              <CustomTouchableButton viewStyle={styles.ModalInviteButton} onPress={() => onShare(store, false, translate('inviteAndEarn.earnMore.inviteButton'), 'Earn More Modal')}>
                <CustomText style={styles.ButtonText}>{translate('inviteAndEarn.earnMore.inviteButton')}</CustomText>
              </CustomTouchableButton>
            </CustomImageBackground>
          </CardView>
        </View>
      </SwipeModal>
  )
}))

export default EarnMoreModal
