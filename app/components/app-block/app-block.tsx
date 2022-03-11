import React from 'react'
import { Text, View } from 'react-native'
import { SwipeModal } from '../swipe-modal/swipe-modal'
import { AppBlockModalProps } from './app-block.props'
import { styles } from './app-block.styles'
import OrangeInfoIcon from '../toaster/assets/orange-info-icon.svg'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { translate } from '@translate'

const LocationBlockedModal = ({ onExit }) => {
  return (
    <View style={styles.Container} >
      <View style={styles.AlertIconContainer}>
        <OrangeInfoIcon height={76} width={76}/>
      </View>
      <View style={styles.AlertInfoContainer}>
        <View style={styles.InfoContainer}>
          <Text style={styles.TitleText}>{translate('blockedMessages.locationBlockedTitle')}</Text>
          <Text style={styles.InfoText}>{translate('blockedMessages.locationBlockedMessage')}</Text>
          <Text style={styles.NoteText} />
          <View style={styles.ButtonWrapper}>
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
          <Text style={styles.TitleText}>{translate('blockedMessages.deviceParamsBlockedTitle')}</Text>
          <Text style={styles.InfoText}>{translate('blockedMessages.deviceParamBlockedMessage')}</Text>
          <Text style={styles.NoteText}>{translate('blockedMessages.deviceParamBlockedSubMessage')}</Text>
          <View style={styles.ButtonWrapper}>
            <CustomTouchableOpacity onPress={onExit} style={styles.ButtonContainer}>
              <Text style={styles.ButtonText}>{'Contact Us'}</Text>
            </CustomTouchableOpacity>
            <CustomTouchableOpacity onPress={onExit} style={styles.ButtonContainerSecondary}>
              <Text style={styles.ButtonText}>{'Exit'}</Text>
            </CustomTouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  )
}

export const AppBlockModal: React.FunctionComponent<AppBlockModalProps> = observer(() => {

  // TODO - remove console when finalized
  console.log('AppBlockModal')

  const store = useStores()
  const { isLocationAllowed, isDeviceParamsAllowed, logout } = store.AuthStore

  const onExit = () => {
    logout()
  }

  // TODO - remove console when finalized
  console.log('isLocationAllowed', isLocationAllowed)
  console.log('isDeviceParamsAllowed', isDeviceParamsAllowed)

  if (isLocationAllowed && isDeviceParamsAllowed) {
    return null
  }

  return (
    <SwipeModal
      isVisible={!isLocationAllowed || !isDeviceParamsAllowed}
      inOutAnimation={'slide'}
      onBackdropPress={null}
      onModalHide={onExit}
      showHeader={false}
      animationOffset={-500}
      enableSwipe={false}
    >
      { !isDeviceParamsAllowed
        ? <DeviceParamsBlockedModal onExit={onExit} />
        : <LocationBlockedModal onExit={onExit} />
      }
    </SwipeModal>
  )
})
