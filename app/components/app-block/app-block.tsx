import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { Text, View, BackHandler } from 'react-native'

import { SwipeModal } from '../swipe-modal/swipe-modal'

import { AppBlockModalProps } from './app-block.props'
import { styles } from './app-block.styles'
import OrangeInfoIcon from '../toaster/assets/orange-info-icon.svg'
import SuccessInfoIcon from '../toaster/assets/success-info-icon.svg'
import BlueInfoIcon from '../toaster/assets/blue-info-icon.svg'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

const getInfoIcon = (status) => {
  switch (status) {
    case 'requested': return <OrangeInfoIcon height={76} width={76}/>
    case 'failure': return <OrangeInfoIcon height={76} width={76}/>
    case 'success': return <SuccessInfoIcon height={76} width={76}/>
    default: return <BlueInfoIcon height={76} width={76}/>
  }
}

export const AppBlockModal = memo(forwardRef((props: AppBlockModalProps, ref) => {
  const appBlockModalRef = useRef(null)

  const onExit = () => {
    BackHandler.exitApp()
  }

  const show = useRef(() => {
    appBlockModalRef.current.show()
  }).current

  const hide = useRef(() => {
    appBlockModalRef.current.hide()
  }).current

  const blockAppAccess = useRef(async () => {
    show()
  }).current

  useImperativeHandle(ref, () => ({ show, hide, blockAppAccess }))

  return (
    <SwipeModal
      ref={appBlockModalRef}
      isVisible={false}
      onBackdropPress={hide}
      onModalHide={hide}
      showHeader={false}
      animationOffset={-500}
    >
      <View style={styles.Container} >
        <View style={styles.AlertIconContainer}>
          {getInfoIcon('failure')}
        </View>
        <View style={styles.AlertInfoContainer}>
          <View style={styles.InfoContainer}>
            <Text style={styles.TitleText}>Access Restricted</Text>
            <Text style={styles.InfoText}>Access to PokerBaazi app has been restricted because some suspicious activity was detected on your device.</Text>
            <Text style={styles.NoteText}>Note: Rooted/Jailbroken devices are prohibited</Text>
            <View style={styles.ButtonWrapper}>
              <CustomTouchableOpacity onPress={onExit} style={styles.ButtonContainer}>
                <Text style={styles.ButtonText}>{'Contact Us'}</Text>
              </CustomTouchableOpacity>
              <CustomTouchableOpacity
                onPress={onExit}
                style={styles.ButtonContainerSecondary}
              >
                <Text style={styles.ButtonText}>{'Exit'}</Text>
              </CustomTouchableOpacity>
            </View>
          </View>
        </View>
      </View>

    </SwipeModal>
  )
})
)
