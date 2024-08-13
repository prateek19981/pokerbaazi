import { observer } from 'mobx-react-lite'
import React, { useRef } from 'react'
import { useNavigation } from '@react-navigation/native'
import { CustomFastText, CustomPressable, Icon, NudgeV2 } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'
import { NUDGE_TYPES } from '@constants'
import { styles } from './home-screen-nudges.styles'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

interface BirthdayNudgeProps {
  onCloseNudge: FunctionType
}

const ViewButton = ({ onPress }) => (
  <CustomPressable onPress={onPress} style={styles.ViewButtonContainer}>
    <CustomFastText style={styles.ViewText}>{'Explore'}</CustomFastText>
    <Icon name={'more-arrow'} size={9} color={colors.palette.white} />
  </CustomPressable>
)

export const BirthdayNudge = observer((props: BirthdayNudgeProps) => {
  const { onCloseNudge } = props
  const store = useStores()
  const navigation = useNavigation()

  const ActionComponent = useRef(() => <ViewButton onPress={onContainerPress} />).current

  const onClose = () => {
    onCloseNudge({ type: NUDGE_TYPES.BIRTHDAY_NUDGE })
    store.MissionsStore.setShowBirthdayTaskNudge(false)
  }

  const onContainerPress = () => {
    trackEventCleverTap(TRACK_EVENTS.BIRTHDAY_NUDGE_EXPLORE_BUTTON_CLICKED,
      store.AuthStore,
      {},
      true,
      true
    )
    onClose()
    navigation.navigate('Cashier') // Navigate to Cashier
  }

  return (
    <NudgeV2
      showActionItem
      carousalVisible
      title={'View Birthday Offer!'}
      onContainerPress={onContainerPress}
      onClose={onClose}
      containerStyle={styles.MissionNudgeContainer}
      showDismissIcon={false}
      ActionComponent={ActionComponent}
      actionText={''}
    />
  )
})
