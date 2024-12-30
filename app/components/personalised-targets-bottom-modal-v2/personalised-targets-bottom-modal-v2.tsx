import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'

import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, PTActiveTargetItem, SwipeModal } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { getImage } from '@assets'
import { makeStyles } from './personalised-targets-bottom-modal-v2.styles'

export const PersonalisedTargetsBottomModalV2 = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const [isVisibleModal, setIsVisibleModal] = useState(false)

  const { activeTargetsToShowOnHome } = store.PersonalisedTargetStoreV2
  const { homeScreenFocused, closeAppDrawer } = store.AppStateStore

  useEffect(() => {
    if (activeTargetsToShowOnHome?.length) {
      setIsVisibleModal(true)
    } else {
      setIsVisibleModal(false)
    }
  }, [activeTargetsToShowOnHome])

  const closeModal = (): void => {
    setIsVisibleModal(false)

  }

  const handleButtonPress = (): void => {
    navigation.navigate('PersonalisedTargetV2')
    closeModal()
    closeAppDrawer()
    trackEventCleverTap(TRACK_EVENTS.PT_HOME_SCREEN_NUDGE_CLICKED, store.AuthStore, {
      click_action: 'View All Missions',
      case: 'ASSIGNED',
      source: 'HOME'
    })
  }

  const onItemPressCallback = (): void => {
    closeModal()
    closeAppDrawer()
    trackEventCleverTap(TRACK_EVENTS.PT_HOME_SCREEN_NUDGE_CLICKED, store.AuthStore, {
      click_action: 'card',
      case: 'ASSIGNED',
      source: 'HOME'
    })
  }

  const trackAppearedEvent = (): void => {
    trackEventCleverTap(TRACK_EVENTS.PT_HOME_SCREEN_NUDGE_APPEARED, store.AuthStore, {
      case: 'ASSIGNED',
      source: 'HOME'
    })
  }

  if (!homeScreenFocused) {
    return null
  }

  return (
    <SwipeModal
      tag={'PTBottomModal'}
      isVisible={isVisibleModal}
      onBackdropPress={closeModal}
      onModalHide={closeModal}
      slideDirection={'bottom'}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      onModalOpening={trackAppearedEvent}
    >
      <CustomView style={styles.Container}>
        <CustomView style={styles.ContentContainer}>
          <CustomImage source={getImage('image_pt_bottom_modal_bg')} style={styles.ModalBg} resizeMode={'stretch'} />
          <CustomView style={styles.ModalHeaderImageContainer}>
            <CustomImage source={getImage('image_target_illustration')} style={styles.ModalHeaderImage} resizeMode={'contain'} />
          </CustomView>
          <CustomView style={styles.HeaderContainer}>
            <CustomText style={styles.HeaderTitle}>{'My Missions'}</CustomText>
            <CustomText style={styles.HeaderSubtitle}>{'Achieve Missions & Earn Rewards'}</CustomText>
          </CustomView>
          <CustomView style={styles.TargetListContainer}>
            {activeTargetsToShowOnHome.map((item) => (
              <PTActiveTargetItem targetData={item} containerStyle={styles.TargetItem} onPressCallback={onItemPressCallback} />
            ))}
          </CustomView>
          <CustomTouchableOpacity onPress={handleButtonPress} style={styles.ButtonBackground}>
            <CustomText style={styles.ButtonText}>{'View All Missions'}</CustomText>
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
})
