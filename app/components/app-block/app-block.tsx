import React from 'react'
import { BackHandler, Text, View } from 'react-native'

import { SwipeModal } from '../swipe-modal/swipe-modal'

import { AppBlockModalProps } from './app-block.props'
import { styles } from './app-block.styles'
import OrangeInfoIcon from '../toaster/assets/orange-info-icon.svg'
import SuccessInfoIcon from '../toaster/assets/success-info-icon.svg'
import BlueInfoIcon from '../toaster/assets/blue-info-icon.svg'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

const getInfoIcon = (status) => {
  switch (status) {
    case 'requested': return <OrangeInfoIcon height={76} width={76}/>
    case 'failure': return <OrangeInfoIcon height={76} width={76}/>
    case 'success': return <SuccessInfoIcon height={76} width={76}/>
    default: return <BlueInfoIcon height={76} width={76}/>
  }
}

const LocationBlockedModal = ({ onExit }) => {
  return (
    <View style={styles.Container} >
      <View style={styles.AlertIconContainer}>
        {getInfoIcon('failure')}
      </View>
      <View style={styles.AlertInfoContainer}>
        <View style={styles.InfoContainer}>
          <Text style={styles.TitleText}>Access Restricted</Text>
          <Text style={styles.InfoText}>Access to PokerBaazi app has been restricted since you are from a restricted location.</Text>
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

  console.log('AppBlockModal')

  const store = useStores()
  const { isLocationAllowed, isDeviceParamsAllowed } = store.AuthStore

  const onExit = () => {
    BackHandler.exitApp()
  }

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
