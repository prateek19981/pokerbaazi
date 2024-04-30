import { observer } from 'mobx-react-lite'
import React from 'react'

import { NudgeV2 } from '@components'
import { useStores } from '@models'

import { NUDGE_TYPES } from '@constants'
import { styles } from './home-screen-nudges.styles'
interface MissionAvailableNudgeProps {
    onPress: FunctionType
    onCloseNudge: FunctionType
  }

export const MissionAvailableNudge = observer((props: MissionAvailableNudgeProps) => {
  const { onPress } = props
  const store = useStores()
  const onContainerPress = () => {
    onClose()
    onPress?.()
  }

  const onClose = () => {
    props.onCloseNudge({ type: NUDGE_TYPES.MISSION_NUDGE })
    store.MissionsStore.setShowDailyTaskNudge(false) }

  return (
      <NudgeV2
        showActionItem
        carousalVisible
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
})
