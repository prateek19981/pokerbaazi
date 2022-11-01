import React, { useMemo, useRef } from 'react'
import { LayoutChangeEvent, View } from 'react-native'

import { MILESTONE_STATUS } from '../../personalised-targets-target-details'
import { PersonalisedTargetMilestoneStatusView } from '../personalised-targets-target-details-milestone-status-view/personalised-targets-target-details-milestone-status-view'
import { PersonalisedTargetCompletedMilestone, PersonalisedTargetInProgressMilestone, PersonalisedTargetNotStartedMilestone } from '../personalised-targets-target-details-milestone'

import { styles } from './personalised-targets-target-details-target-milestone.styles'

type PersonalisedTargetTargetMilestoneProps = {
  progressBarRef?: any
  status?: MILESTONE_STATUS
  setMilestoneHeight: (height: number) => void
  setLastMilestoneHeight: (height: number) => void
  milestones: Array<any>
  eligibleCoins: number
  onClaimPress: (milestone) => void
  setMilestoneStatusPositions: (positions: number[]) => void
}

const getMilestoneStatus = (milestone: any, eligibleCoins, chasingMilestone) => {
  if (milestone.coins <= eligibleCoins) {
    return MILESTONE_STATUS.COMPLETED
  }
  if (chasingMilestone.milestoneId === milestone.milestoneId) {
    return MILESTONE_STATUS.IN_PROGRESS
  }
  return MILESTONE_STATUS.NOT_STARTED
}

const MilestoneItem = (props: { status: MILESTONE_STATUS; milestoneData; eligibleCoins; onClaimPress }) => {
  const { status, milestoneData, eligibleCoins, onClaimPress } = props

  switch (status) {
    case MILESTONE_STATUS.COMPLETED:
      return <PersonalisedTargetCompletedMilestone milestoneData={milestoneData} onClaimPress={onClaimPress} />
    case MILESTONE_STATUS.IN_PROGRESS:
      return <PersonalisedTargetInProgressMilestone milestoneData={milestoneData} eligibleCoins={eligibleCoins} />
    case MILESTONE_STATUS.NOT_STARTED:
      return <PersonalisedTargetNotStartedMilestone milestoneData={milestoneData} />
  }
  return null
}

export const PersonalisedTargetMilestone = (props: PersonalisedTargetTargetMilestoneProps) => {
  const { milestones, eligibleCoins, setMilestoneHeight, setLastMilestoneHeight, onClaimPress, setMilestoneStatusPositions } = props

  const milestoneStatusRefs = useRef<View[]>([]).current
  const containerRef = useRef(null)

  const chasingMilestone = useMemo(() => {
    return milestones.find((item) => item.coins > (eligibleCoins || 0))
  }, [eligibleCoins, milestones])

  const onLayoutContainer = useRef((event: LayoutChangeEvent) => {
    setMilestoneHeight(event.nativeEvent.layout.height)
    const milestoneStatusPositionsY = []
    milestoneStatusRefs.forEach((milestoneStatusRef, index) => {
      milestoneStatusRef.measureLayout(
        containerRef.current,
        (...result) => {
          milestoneStatusPositionsY[index] = result[1]
          if (milestones.length && milestoneStatusPositionsY.length === milestones.length) {
            setMilestoneStatusPositions?.(milestoneStatusPositionsY)
          }
        },
        () => {},
      )
    })
  }).current

  const onLayoutLastMilestone = useRef((event: LayoutChangeEvent) => {
    setLastMilestoneHeight(event.nativeEvent.layout.height)
  }).current

  return (
    <View ref={containerRef} onLayout={onLayoutContainer} style={styles.Container}>
      {milestones.map((item, index) => {
        const status = getMilestoneStatus(item, eligibleCoins, chasingMilestone)
        const isLastMilestone = index === milestones.length - 1
        return (
          <View
            key={`target-milestones-view-${item.milestoneId}-${index}`}
            onLayout={isLastMilestone ? onLayoutLastMilestone : null}
            style={styles.MilestoneContainer}
          >
            <View
              ref={(ref) => {
                milestoneStatusRefs[index] = ref
              }}
              collapsable={false}
            >
              <PersonalisedTargetMilestoneStatusView milestoneStatus={status} />
            </View>
            <MilestoneItem status={status} milestoneData={item} eligibleCoins={eligibleCoins} onClaimPress={onClaimPress} />
          </View>
        )
      })}
    </View>
  )
}
