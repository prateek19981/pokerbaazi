import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import React, { useRef } from 'react'
import { View } from 'react-native'

import { Lotties } from '@assets'
import { CustomLottieView, NudgeV2 } from '@components'
import { useStores } from '@models'

import { NUDGE_TYPES } from '@constants'
import { styles } from './home-screen-nudges.styles'

interface AppUpdateNudgeProps {
    onCloseNudge: FunctionType
  }

const NudgeLeftIcon = () => {
  const isFocused = useIsFocused()
  if (isFocused) {
    return <CustomLottieView style={styles.LottieView} source={Lotties.Bell} loop={true} autoPlay={true} />
  } else {
    return <View style={styles.LottieView} />
  }
}

export const AppUpdateNudge = observer((props: AppUpdateNudgeProps) => {
  const navigation = useNavigation()

  const store = useStores()
  const { setUpdateNudgeVisible } = store.AppUpdateStore

  const onPress = useRef(() => navigation.navigate('AppSettingsUpdates')).current

  const closeNudge = () => {
    props.onCloseNudge({ type: NUDGE_TYPES.APP_UPDATE_NUDGE, })
    setUpdateNudgeVisible(false) }

  return (
      <NudgeV2
        showActionItem
        title={'New Update Available'}
        description={`Check out what's new`}
        actionText={'View'}
        onContainerPress={onPress}
        onActionItemPress={onPress}
        onClose={closeNudge}
        containerStyle={styles.UpdateNudgeContainer}
        showDismissIcon={true}
        LeftIconComponent={() => <NudgeLeftIcon />}
      />
  )
})
