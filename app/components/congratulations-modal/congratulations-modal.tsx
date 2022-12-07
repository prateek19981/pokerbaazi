import React, { forwardRef, useCallback, useRef } from 'react'
import { View } from 'react-native'

import { CustomFastImage, CustomImageBackground, CustomTouchableOpacity, SwipeModal } from '@components'
import { colors } from '@theme'

import { styles } from './congratulations-modal.styles'
import { observer } from 'mobx-react-lite'
import { images } from '@utils'
import { useFocusEffect } from '@react-navigation/native'
import { useStores } from '@models'
import { StartPlayingButton } from './components/start-playing-button/start-playing-button'

interface CongratulationsModalProps {}

export const CongratulationsModal = observer(
  forwardRef((props: CongratulationsModalProps, ref) => {
    const store = useStores()
    const buttonAnimationRef = useRef(null)

    const { isCongratulationsModalVisible, setIsCongratulationsModalVisible } = store.UserStore

    const hide = useRef(() => {
      setIsCongratulationsModalVisible(false)
      buttonAnimationRef.current.resetAnimation()
    }).current

    useFocusEffect(
      useCallback(() => {
        if (isCongratulationsModalVisible) {
          buttonAnimationRef.current.animateButton()
        }
      }, [isCongratulationsModalVisible]),
    )

    if (!isCongratulationsModalVisible) {
      return null
    }

    return (
      <SwipeModal
        tag={'CongratulationsModal'}
        isVisible={true}
        onBackdropPress={hide}
        onModalHide={hide}
        animationOffset={-500}
        modalStyle={styles.Modal}
        showHeader={false}
        avoidKeyboard={true}
        keyboardVerticalOffset={-140}
        enableSwipe={false}
        backdropColor={colors.palette.blackT80}
        slideDirection={'bottom'}
      >
        <View style={styles.ModalBackground}>
          <View style={styles.ImagesContainer}>
            <CustomFastImage source={images['image_congratulations_box']} style={styles.CongratulationBoxImage} resizeMode={'contain'} />
            <CustomImageBackground
              source={images['image_5lac-chips_container']}
              style={styles.FiveLacChipsContainer}
              resizeMode={'contain'}
            >
              <CustomFastImage source={images['image_5_lac_chips']} style={styles.FiveLacChipsImage} resizeMode={'contain'} />
              <StartPlayingButton ref={buttonAnimationRef} hide={hide} />
            </CustomImageBackground>
            <CustomTouchableOpacity style={styles.CloseButton} onPress={hide}>
              <CustomFastImage source={images['image_close']} style={styles.CloseImage} />
            </CustomTouchableOpacity>
          </View>
        </View>
      </SwipeModal>
    )
  }),
)
