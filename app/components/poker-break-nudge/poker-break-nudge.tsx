import { observer } from 'mobx-react-lite'
import React from 'react'

import { CustomImage, CustomPressable, CustomText, CustomTouchableOpacity, CustomView, Icon, NudgeV2 } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'

import { styles } from './poker-break-nudge.style'
import { getImage } from '@assets'
import { useNavigation } from '@react-navigation/native'
import RgTimer from '../../screens/responsible-gaming/components/rg-timer/rg-timer'
interface PokerBreakNudgeProps {
  endTime: string
  timerEndHandler: FunctionType
  screenId: string
}
interface IViewButton {
  onPress: FunctionType
  endTime: string
  timerEndHandler: FunctionType
  screenId: string
}
const ViewButton = observer((props: IViewButton) => {
  const { onPress, endTime, timerEndHandler, screenId } = props
  return (
    <CustomPressable onPress={onPress} style={styles.ViewButtonContainer}>
      <RgTimer cooldownDate={endTime} timerEndHandler={timerEndHandler} screenId={screenId} />
      <Icon name={'more-arrow'} size={12} color={colors.palette.greyA6A} style={styles.MoreIcon} />
    </CustomPressable>
  )
})

const leftComponent = (): React.JSX.Element => {
  const store = useStores()

  const { updateShowInfoModal } = store.ResponsibleGamingStore.PokerBreakStore
  return (
    <CustomView style={styles.RightContainer}>
      <CustomImage source={getImage('clock')} style={styles.Clock} />
      <CustomText style={styles.Text}>Poker Break ends</CustomText>
      <CustomTouchableOpacity
        onPress={() => {
          updateShowInfoModal(true)
        }}
        style={styles.InfoIcon}
      >
        <Icon name={'info-icon-cashier'} size={16} color={colors.palette.grey909} />
      </CustomTouchableOpacity>
    </CustomView>
  )
}

export const PokerBreakNudge = observer((props: PokerBreakNudgeProps) => {
  const {endTime, timerEndHandler, screenId} = props
  const navigation = useNavigation()
  const onContainerPress = (): void => {
    navigation.navigate('PokerBreak')
  }

  const ActionComponent = () => <ViewButton onPress={onContainerPress} endTime={endTime} timerEndHandler={timerEndHandler} screenId={screenId} />

  return (
    <NudgeV2
      showActionItem
      title={''}
      carousalVisible
      onContainerPress={onContainerPress}
      onClose={() => {}}
      containerStyle={styles.NudgeContainer}
      showDismissIcon={false}
      ActionComponent={ActionComponent}
      actionText={''}
      LeftIconComponent={leftComponent}
    />
  )
})
