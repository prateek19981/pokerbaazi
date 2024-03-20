import React, { useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'

import { CustomLottieView, Nudge } from '@components'
import { Lotties } from '@assets'
import { useStores } from '@models'
import { parseBool } from '@utils'

import { styles } from './home-screen-nudges.styles'

interface HomeScreenNudgesProps {
  onMissionNudgePress: FunctionType
}

interface MissionAvailableNudgeProps {
  onPress: FunctionType
}

const NudgeLeftIcon = () => {
  const isFocused = useIsFocused()
  if (isFocused) {
    return <CustomLottieView style={styles.LottieView} source={Lotties.Bell} loop={true} autoPlay={true} />
  } else {
    return <View style={styles.LottieView} />
  }
}

const AppUpdateNudge = observer(() => {
  const navigation = useNavigation()

  const store = useStores()
  const { updateNudgeVisible, setUpdateNudgeVisible } = store.AppUpdateStore

  useEffect(() => {
    setUpdateNudgeVisible(parseBool(store.AppUpdateStore.showUpdateNudge))
  }, [])

  const onPress = useRef(() => navigation.navigate('AppSettingsUpdates')).current

  const closeNudge = () => setUpdateNudgeVisible(false)

  return updateNudgeVisible ? (
    <Nudge
      title={'New Update Available'}
      description={`Check out what's new`}
      actionText={'View Details'}
      onContainerPress={onPress}
      onActionItemPress={onPress}
      onClose={closeNudge}
      containerStyle={styles.UpdateNudgeContainer}
      showDismissIcon={true}
      LeftIconComponent={() => <NudgeLeftIcon />}
    />
  ) : null
})

const MissionAvailableNudge = observer((props : MissionAvailableNudgeProps) => {

  const { onPress } = props
  const store = useStores()
  const { isMissionNudgeActive } = store.MissionsStore

  const onContainerPress = () => {
    onClose()
    onPress?.()
  }

  const onClose = () => store.MissionsStore.setShowDailyTaskNudge(false)

  if (isMissionNudgeActive) {
    return (
      <Nudge
        title={'You have been assigned a task for today'}
        description={''}
        actionText={'View'}
        onContainerPress={onContainerPress}
        onActionItemPress={onContainerPress}
        onClose={onClose}
        containerStyle={styles.MissionNudgeContainer}
        showDismissIcon={true}
        LeftIconComponent={() => null}
      />
    )
  }
  return null
})

export const HomeScreenNudges = (props: HomeScreenNudgesProps) => {
  return (
    <>
      <AppUpdateNudge />
      <MissionAvailableNudge onPress={props.onMissionNudgePress}/>
    </>
  )
}
