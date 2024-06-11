import React, { useRef } from 'react'

import { CustomButton, CustomImage, CustomText, CustomTouchableOpacity, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { makeStyles } from './ofc-info-video-modal.styles'
import { TRACK_EVENTS, trackEventCleverTap, deeplinkNavigate } from '@utils'
import { useNavigation } from '@react-navigation/native'

interface OfcInfoVideoModalProps {
  isVisible: boolean
  onModalHide: FunctionType
  goToOfpLobbyAction: FunctionType
}
export const OfcInfoVideoModal: React.FunctionComponent<OfcInfoVideoModalProps> = (props) => {
  const store = useStores()
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide, goToOfpLobbyAction } = props
  const navigation = useNavigation()
  const { videoImageUri, videoImageRedirection } = store.AppStaticConfigStore.ofcRewardsConfig
  const handleContinue = () => {
    onModalHide()
    trackEventCleverTap(TRACK_EVENTS.OFCM_BS_UNDERSTOOD_CLICKED, store.AuthStore, {}, true, true)
  }
  const onVideoPress = useRef(() => {
    onModalHide()
    if (videoImageRedirection) {
      deeplinkNavigate(navigation, videoImageRedirection, store)
    }
  }).current
  return (
    <SwipeModal
      tag={'InfoVideoDialog'}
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
            <CustomText style={styles.InfoHeadingText}>{'What are OFP Rewards?'}</CustomText>
          </CustomView>
          <CustomView>
            <CustomText style={styles.InfoSubHeadingText}>{'Learn how to claim'}</CustomText>
          </CustomView>
        </CustomView>

        <CustomTouchableOpacity style={styles.VideoContainer} onPress={onVideoPress}>
          <CustomImage source={{ uri: videoImageUri || '' }} style={styles.VideoImage} resizeMode={'cover'} />
        </CustomTouchableOpacity>
        <CustomView style={styles.ButtonWrapper}>
          <CustomButton
            onPress={handleContinue}
            containerStyle={styles.ButtonLeftContainer}
            title={'Close'}
            titleStyle={styles.ButtonLeftTitle}
          />
          <CustomButton
            onPress={goToOfpLobbyAction}
            containerStyle={styles.ButtonRightContainer}
            title={'Go to OFP Lobby'}
            titleStyle={styles.ButtonRightTitle}
          />
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
}
