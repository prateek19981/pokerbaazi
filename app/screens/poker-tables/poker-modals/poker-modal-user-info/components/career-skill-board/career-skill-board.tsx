import { CustomTouchableOpacity, SkillLeaderboard } from '@components'
import React, { memo } from 'react'
import { styles } from './career-skill-board.styles'

export interface ICareerSkillBoardProps {
  onCancelPress: () => void
}

export const CareerSkillBoard = memo((props: ICareerSkillBoardProps) => {
  const { onCancelPress } = props

  return (
    <CustomTouchableOpacity style={styles.OuterContainer} onPress={onCancelPress} activeOpacity={1}>
      <CustomTouchableOpacity style={styles.InnerContainer} onPress={undefined} activeOpacity={1}>
        <SkillLeaderboard isModal={true} />
      </CustomTouchableOpacity>
    </CustomTouchableOpacity>
  )
})
