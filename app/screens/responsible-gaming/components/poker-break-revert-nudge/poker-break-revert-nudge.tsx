import { observer } from 'mobx-react-lite'
import React from 'react'

import { CustomButton, CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'

import { styles } from './poker-break-revert-nudge.style'
import { getImage } from '@assets'
import RgTimer from '../rg-timer/rg-timer'
interface PokerBreakNudgeProps {
  isRevertEnable: boolean
  onRevertPress: FunctionType
  expiringOn: string
  timerEndHandler: FunctionType
  pokerBreakCount?: number
}
interface LeftComponentProps {
  expiringOn: string
  timerEndHandler: FunctionType
}

const RevertButton = ({ isRevertEnable, onRevertPress }): React.JSX.Element => (
  <CustomButton
    title={'Revert'}
    containerStyle={styles.ButtonContainer}
    titleStyle={styles.ButtonTitle}
    onPress={onRevertPress}
    disabled={!isRevertEnable}
    disabledContainerStyle={styles.DisabledContainerStyle}
    disabledTitleStyle={styles.DisabledTitle}
  />
)

const LeftComponent: React.FC<LeftComponentProps> = (props: LeftComponentProps) => {
  const {expiringOn, timerEndHandler} = props
  const store = useStores()
  const { updateShowInfoModal } = store.ResponsibleGamingStore.PokerBreakStore
  return (
    <CustomView style={styles.RightContainer}>
      <CustomImage source={getImage('clock')} style={styles.Clock} />
      <CustomView>
        <CustomView style={styles.RightContainer}>
          <CustomText style={styles.Text}>Poker Break</CustomText>
          <CustomTouchableOpacity
            onPress={() => {
              updateShowInfoModal(true)
            }}
            style={styles.InfoIcon}
          >
            <Icon name={'info-icon-cashier'} size={16} color={colors.palette.grey909} />
          </CustomTouchableOpacity>
        </CustomView>
        <RgTimer cooldownDate={expiringOn} timerEndHandler={timerEndHandler} screenId="PokerBreak" />
      </CustomView>
    </CustomView>
  )
}

export const PokerBreakRevertNudge = observer((props: PokerBreakNudgeProps) => {
  const { isRevertEnable, onRevertPress, expiringOn, timerEndHandler, pokerBreakCount = 0 } = props

  return (
    <CustomView style={styles.NudgeContainer}>
      <LeftComponent expiringOn= {expiringOn} timerEndHandler= {timerEndHandler} />
      {(isRevertEnable || pokerBreakCount < 2) && <RevertButton isRevertEnable={isRevertEnable} onRevertPress={onRevertPress} />}
    </CustomView>
  )
})
