import { getImage, ImageType } from '@assets'
import { CustomImage, CustomView } from '@components'
import { useTheme } from '@theme'
import React, { memo, useMemo } from 'react'
import { makeStyles } from './up-down-arrow.styles'

export const getUpDownIcon = (value: number): ImageType => {
  if (value === 0) {
    return 'poy_leaderboard_no_change_icon'
  } else if (value > 0) {
    return 'poy_leaderboard_up_icon'
  }
  return 'poy_leaderboard_down_icon'
}

export interface UpDownArrowProps {
  jumpValue: number
  contentStyle?: ObjectType
}

export const UpDownArrow: React.FunctionComponent<UpDownArrowProps> = memo((props: UpDownArrowProps) => {
  const { jumpValue, contentStyle = {} } = props
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const jumpImg = useMemo(() => getUpDownIcon(jumpValue), [jumpValue])

  return (
    <CustomView style={[styles.UpDownIconView, contentStyle, !jumpValue && styles.MarginTop]}>
      <CustomImage source={getImage(jumpImg)} style={[styles.UpDownIcon, contentStyle]} />
    </CustomView>
  )
})
