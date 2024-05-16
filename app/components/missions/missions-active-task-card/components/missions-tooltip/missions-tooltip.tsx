import React, { useRef, memo } from 'react'
import { MISSIONS_TOOLTIP_POPOVER_TYPES, toolTipProps, MISSIONS_TOOLTIP_VARIANTS, MISSIONS_REWARD_TYPES } from '@constants'
import { styles } from './missions-tooltip.styles'
import { CustomFastText, CustomView, Icon, Tooltip } from '@components'
import { translate } from '@translate'
import { colors } from '@theme'
import { getTextHeight } from '@utils'

interface MissionsTooltipProps {
  toolTipType: MISSIONS_TOOLTIP_VARIANTS
  popOverType: MISSIONS_TOOLTIP_POPOVER_TYPES
  rewardType: string
  description?: string
}

export const MissionsTooltip = memo((props: MissionsTooltipProps) => {
  const {
    toolTipType,
    popOverType,
    rewardType,
    description = ''
  } = props

  const renderPopover = (type: MISSIONS_TOOLTIP_POPOVER_TYPES) => {
    return (
      <CustomView style={styles.ToolTipContentContainer}>
        <CustomFastText style={styles.ToolTipContent}>
          {type === MISSIONS_TOOLTIP_POPOVER_TYPES.COIN ? translate(rewardType === MISSIONS_REWARD_TYPES.RCC ? 'missions.rccText' : 'missions.rcbText') : description}
        </CustomFastText>
      </CustomView>
    )
  }

  const getHeight = useRef(() => {
    const height = getTextHeight(description, 50, 15)
    return height + 20
  }).current

  return (
    <Tooltip
      skipAndroidStatusBar={true}
      containerStyle={styles.DropDownContainer}
      backgroundColor={colors.palette.blue191}
      overlayColor={colors.palette.transparent}
      popover={renderPopover(popOverType)}
      closeOnlyOnBackdropPress={true}
      height={toolTipType === MISSIONS_TOOLTIP_VARIANTS.TnC ? getHeight() : toolTipProps.toolTipHeight}
      width={toolTipProps.toolTipWidth}
    >
      {
        toolTipType === MISSIONS_TOOLTIP_VARIANTS.TnC
          ? <CustomFastText style={styles.TnCText}>{translate('missions.termsAndConditions')}</CustomFastText>
          : <Icon name={'info-icon-small'} size={20} color={colors.palette.orange} />
      }
    </Tooltip>
  )
})
