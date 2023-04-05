import React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { translate } from '@translate'
import { Device } from '@utils'

import { ModalAnimation, SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { CustomText, CustomTouchableOpacity } from '../custom-native-components'

import OrangeInfoIcon from '../toaster/assets/orange-info-icon.svg'

import { AppBlockModalProps } from './app-block.props'
import { styles } from './app-block.styles'

const LocationBlockedModal = ({ onExit }) => {
  return (
    <View style={styles.Container} >
      <View style={styles.AlertIconContainer}>
        <OrangeInfoIcon height={76} width={76}/>
      </View>
      <View style={styles.AlertInfoContainer}>
        <View style={styles.InfoContainer}>
          <CustomText style={styles.TitleText}>{translate('blockedMessages.locationBlockedTitle')}</CustomText>
          <CustomText style={styles.InfoText}>{translate('blockedMessages.locationBlockedMessage')}</CustomText>
          {/* FIXME - EMPTY TEXT VIEW */}
          <CustomText style={styles.NoteText} />
          <View style={styles.ButtonWrapper}>
            <CustomTouchableOpacity onPress={onExit} style={styles.ButtonContainerSecondary}>
              <CustomText style={styles.ButtonText}>{'Exit'}</CustomText>
            </CustomTouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  )
}

const DeviceParamsBlockedModal = ({ onExit }) => {
  return (
    <View style={styles.Container} >
      <View style={styles.AlertIconContainer}>
        <OrangeInfoIcon height={76} width={76}/>
      </View>
      <View style={styles.AlertInfoContainer}>
        <View style={styles.InfoContainer}>
          <CustomText style={styles.TitleText}>{translate('blockedMessages.deviceParamsBlockedTitle')}</CustomText>
          <CustomText style={styles.InfoText}>{translate('blockedMessages.deviceParamBlockedMessage')}</CustomText>
          <CustomText style={styles.NoteText}>{translate('blockedMessages.deviceParamBlockedSubMessage')}</CustomText>
          <View style={styles.ButtonWrapper}>
            <CustomTouchableOpacity onPress={onExit} style={styles.ButtonContainerSecondary}>
              <CustomText style={styles.ButtonText}>{'Exit'}</CustomText>
            </CustomTouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  )
}

export const AppBlockModal: React.FunctionComponent<AppBlockModalProps> = observer(() => {

  const store = useStores()
  const { isLocationAllowed, isDeviceParamsAllowed } = store.AuthStore

  const onExit = () => {
    store.AuthStore.logout()
  }

  if (Device.isDebug || (isLocationAllowed && isDeviceParamsAllowed)) {
    return null
  }

  return (
    <SwipeModal
      isVisible={!isLocationAllowed || !isDeviceParamsAllowed}
      inOutAnimation={ModalAnimation.SLIDE}
      onBackdropPress={null}
      onModalHide={onExit}
      showHeader={false}
      animationOffset={-500}
      enableSwipe={false}
      tag={'AppBlock'}
    >
      { !isDeviceParamsAllowed
        ? <DeviceParamsBlockedModal onExit={onExit} />
        : <LocationBlockedModal onExit={onExit} />
      }
    </SwipeModal>
  )
})
