import React from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { CustomImage, CustomFastText, CustomTouchableOpacity, CustomView, IconAvatar, SwipeModal } from '@components'
import { styles } from './poker-shuffled-avatar-added-modal.styles'
import { translate } from '@translate'
import { getAvatarIcon, getImage } from '@assets'
import { useNavigation } from '@react-navigation/native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

export const PokerShuffledAvatarAddedModal = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const { isAvatarBadgeChangeSheetVisible, toggleAvatarBadgeChangeSheetVisibility } = store.PokerShuffledStore

  const hideModal = (): void => {
    toggleAvatarBadgeChangeSheetVisibility(false)
  }

  const onPressStartExploring = (): void => {
    trackEventCleverTap(TRACK_EVENTS.SHUFFLED_BOTTOMSHEET_CLICKED, store.AuthStore, {source: 'avatar_change'})
    hideModal()
    navigation.navigate('DrawerUpdateUserAvatar')
  }

  return (
    <SwipeModal
      enableSwipe={true}
      onBackdropPress={hideModal}
      onModalHide={hideModal}
      isVisible={isAvatarBadgeChangeSheetVisible}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      animationOffset={350}
    >
      <CustomView style={styles.ModalContentContainer}>
        <CustomView style={styles.ImageBackgroundContainer}>
          <CustomImage source={getImage('star_element')} style={styles.ImageStyle} />
        </CustomView>
        <CustomView style={styles.IconsContainer}>
          <IconAvatar showRing icon={getAvatarIcon(1004)} style={styles.SideIcons} />
          <IconAvatar showRing icon={getAvatarIcon(1001)} style={styles.SideIcons} />
          <IconAvatar showRing icon={getAvatarIcon(1007)} style={styles.TopIcon} />
        </CustomView>
        <CustomFastText style={styles.ExclusiveText}>{translate('shuffled.exclusiveShuffledAvatars')}</CustomFastText>
        <CustomFastText style={styles.ShowText}>{translate('shuffled.showOffAvatars')}</CustomFastText>

        <CustomTouchableOpacity onPress={onPressStartExploring} style={styles.ButtonContainer}>
          <CustomFastText style={styles.ButtonText}>{translate('shuffled.changeNow')}</CustomFastText>
        </CustomTouchableOpacity>
      </CustomView>
    </SwipeModal>
  )
})
