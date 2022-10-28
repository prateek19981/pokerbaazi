import React from 'react'

import { CustomImage, CustomText } from '@components'
import { images } from '@utils'

import { styles } from './personalised-targets-target-details-milestone.styles'

export const getMilestoneSvg: any = (milestoneId: number, style?) => {
  switch (milestoneId) {
    case 1:
      return <CustomImage source={images['milestone_1']} style={{ ...styles.Milestone, ...style }} />
    case 2:
      return <CustomImage source={images['milestone_2']} style={{ ...styles.Milestone, ...style }} />
    case 3:
      return <CustomImage source={images['milestone_3']} style={{ ...styles.Milestone, ...style }} />
    case 4:
      return <CustomImage source={images['milestone_4']} style={{ ...styles.Milestone, ...style }} />
    case 5:
      return <CustomImage source={images['milestone_5']} style={{ ...styles.Milestone, ...style }} />
    default:
      return <CustomText>{milestoneId} MILESTONE</CustomText>
  }
}
