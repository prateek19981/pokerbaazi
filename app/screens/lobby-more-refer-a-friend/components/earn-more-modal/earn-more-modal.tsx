import React from 'react'
import { Text, View } from 'react-native'
import { CustomImageBackground, CardView, CustomTouchableButton, SwipeModal } from '@components'
import { styles } from './earn-more-modal.styles'
import { images } from '@utils'
import { useStores } from '@models'
import { EarnMoreModalProps } from './earn-more-modal.props'
import { observer } from 'mobx-react-lite'
import { translate } from '@translate'
import { onShare } from '../share/share'

const EarnMoreModal = observer(
  (props: EarnMoreModalProps, ref) => {
    const { hideEarnMoreModal, onTabChange } = props
    const store = useStores()
    const { referralCode } = store.ReferralStore

    return (
      <SwipeModal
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
                  <Text style={styles.ButtonText}>{translate('inviteAndEarn.earnMore.pokeFriendButton')}</Text>
                </CustomTouchableButton>
              </CustomImageBackground>
            </CardView>
          )}
          <CardView style={styles.ModalCard}>
            <CustomImageBackground source={images['image_refer_invite_illustration']} style={styles.ModalImage}>
              <CustomTouchableButton viewStyle={styles.ModalInviteButton} onPress={() => onShare(store, false, translate('inviteAndEarn.earnMore.inviteButton'), 'Earn More Modal')}>
                <Text style={styles.ButtonText}>{translate('inviteAndEarn.earnMore.inviteButton')}</Text>
              </CustomTouchableButton>
            </CustomImageBackground>
          </CardView>
        </View>
      </SwipeModal>
    )
  },
  { forwardRef: true },
)

export default EarnMoreModal
