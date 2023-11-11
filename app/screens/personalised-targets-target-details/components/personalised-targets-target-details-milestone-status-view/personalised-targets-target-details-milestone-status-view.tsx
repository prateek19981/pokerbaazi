import React from 'react'
import { View } from 'react-native'

import { CustomLinearGradient, CustomImage, CustomImageBackground } from '@components'
import { colors } from '@theme'
import { images } from '@utils'

import { MILESTONE_STATUS } from '../../personalised-targets-target-details'

import { styles } from './personalised-targets-target-details-milestone-status-view.styles'

const InProgressMilestoneStatus = () => (
  <View style={styles.InProgressContainer}>
    <CustomLinearGradient
      colors={[colors.palette.blue005, colors.palette.blue147, colors.palette.blue208, colors.palette.blue32A]}
      style={styles.InProgressGradient}
    />
  </View>
)

const NotStartedMilestoneStatus = () => (
  <View style={styles.NotStartedContainer}>
    <CustomLinearGradient
      colors={[colors.palette.blue005, colors.palette.blue147, colors.palette.blue208, colors.palette.blue32A]}
      style={styles.NotStartedGradient}
    />
  </View>
)

const CompletedMilestoneStatus = () => (
  <View style={styles.CompletedContainer}>
    <CustomImageBackground source={images.milestone_claimed} style={styles.CompletedBackgroundContainer}>
      <CustomImage source={images.thin_check} style={styles.CheckIcon} />
    </CustomImageBackground>
  </View>
)

export const PersonalisedTargetMilestoneStatusView = (props: { milestoneStatus: MILESTONE_STATUS }) => {
  switch (props.milestoneStatus) {
    case MILESTONE_STATUS.COMPLETED:
      return <CompletedMilestoneStatus />
    case MILESTONE_STATUS.IN_PROGRESS:
      return <InProgressMilestoneStatus />
    case MILESTONE_STATUS.NOT_STARTED:
      return <NotStartedMilestoneStatus />
    default :
      return null
  }
}
