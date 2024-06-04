import { observer } from 'mobx-react-lite'
import React, { useRef } from 'react'

import { CustomFastText, CustomPressable, Icon, NudgeV2 } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'

import { NUDGE_TYPES } from '@constants'
import { styles } from './home-screen-nudges.styles'
interface MissionAvailableNudgeProps {
    onPress: FunctionType
    onCloseNudge: FunctionType
  }

const ViewButton = ({ onPress }) => (
    <CustomPressable onPress={onPress} style={styles.ViewButtonContainer}>
      <CustomFastText style={styles.ViewText}>{'View'}</CustomFastText>
      <Icon name={'more-arrow'} size={9} color={colors.palette.white} />
    </CustomPressable>
)

export const MissionAvailableNudge = observer((props: MissionAvailableNudgeProps) => {
  const { onPress } = props
  const store = useStores()
  const onContainerPress = () => {
    onClose()
    onPress?.()
  }

  const ActionComponent = useRef(() => <ViewButton onPress={onContainerPress} />).current

  const onClose = () => {
    props.onCloseNudge({ type: NUDGE_TYPES.MISSION_NUDGE })
    store.MissionsStore.setShowDailyTaskNudge(false) }

  return (
      <NudgeV2
        showActionItem
        carousalVisible
        title={'Your Daily task is ready!'}
        onContainerPress={onContainerPress}
        onClose={onClose}
        containerStyle={styles.MissionNudgeContainer}
        showDismissIcon={false}
        ActionComponent={ActionComponent}
        actionText={''}
      />
  )
})
