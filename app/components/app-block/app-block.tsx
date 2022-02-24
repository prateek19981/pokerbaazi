import React, { forwardRef, memo, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { BackHandler, Text, View } from 'react-native'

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

  const [isLocationAllowed, setIsLocationAllowed] = useState(true)
  const [deviceParamsAllowed, setDeviceParamsAllowed] = useState(true)

  const onExit = () => {
    BackHandler.exitApp()
  }

  const blockAppAccessLocation = useRef(async () => {
    setIsLocationAllowed(false)
  }).current

  const blockAppAccessDeviceParams = useRef(async () => {
    setDeviceParamsAllowed(false)
  }).current

  useImperativeHandle(ref, () => ({ blockAppAccessLocation, blockAppAccessDeviceParams }))

  const locationBlockedModal = useMemo(() => {
    return (
      <SwipeModal
        ref={appBlockModalRef}
        isVisible={!isLocationAllowed}
        inOutAnimation={'slide'}
        onBackdropPress={null}
        onModalHide={onExit}
        showHeader={false}
        animationOffset={-500}
        enableSwipe={false}
      >
        <View style={styles.Container} >
          <View style={styles.AlertIconContainer}>
            {getInfoIcon('failure')}
          </View>
          <View style={styles.AlertInfoContainer}>
            <View style={styles.InfoContainer}>
              <Text style={styles.TitleText}>Access Restricted</Text>
              <Text style={styles.InfoText}>Access to PokerBaazi app has been restricted since you are from a restricted location.</Text>
              <Text style={styles.NoteText}></Text>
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
  }, [isLocationAllowed])

  const deviceParamsBlockedModal = useMemo(() => {
    return (
      <SwipeModal
        ref={appBlockModalRef}
        isVisible={!deviceParamsAllowed}
        inOutAnimation={'slide'}
        onBackdropPress={null}
        onModalHide={onExit}
        showHeader={false}
        animationOffset={-500}
        enableSwipe={false}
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
  }, [deviceParamsAllowed])

  return (
    <>
      { locationBlockedModal }
      { deviceParamsBlockedModal }
    </>
  )
})
)
