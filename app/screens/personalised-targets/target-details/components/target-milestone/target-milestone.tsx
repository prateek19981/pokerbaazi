import React from 'react'
import {View, LayoutChangeEvent} from 'react-native'

import { MILESTONE_STATUS } from '../../target-details'
import { useMilestoneStatusView } from '../milestone-status-view/milestone-status-view'
import { CompletedMilestone, InprogressMilestone, NotStartedMilestone } from '../milestone'
import {styles} from './target-milestone.styles'

type TargetMilestoneProps = {
    progressBarRef?: any
    status?: MILESTONE_STATUS
    setMilestoneHeight: (height: number) => void
    setLastMilestoneHeight: (height: number) => void
    milestones: Array<any>
}

export const TargetMilestone = React.forwardRef((props: TargetMilestoneProps, ref) => {
    const {setMilestoneHeight, setLastMilestoneHeight, milestones} = props
    const progressBarWidth  = 0    

    const [renderMilestoneStatusView] = useMilestoneStatusView()

    const getViewHeight = (event: LayoutChangeEvent) => {
        const {x, y, width, height} = event.nativeEvent.layout;        
        setMilestoneHeight(height)
    }

    const statusView = {
        [MILESTONE_STATUS.COMPLETED] : renderMilestoneStatusView(MILESTONE_STATUS.COMPLETED),
        [MILESTONE_STATUS.IN_PROGRESS] : renderMilestoneStatusView(MILESTONE_STATUS.IN_PROGRESS),
        [MILESTONE_STATUS.NOT_STARTED] : renderMilestoneStatusView(MILESTONE_STATUS.NOT_STARTED),
    }

    const arr = [
        {status: MILESTONE_STATUS.COMPLETED},
        {status: MILESTONE_STATUS.IN_PROGRESS},
        {status: MILESTONE_STATUS.NOT_STARTED},
    ]

    const getLastMilestoneHeight = (event: LayoutChangeEvent) => {
        const {height} = event.nativeEvent.layout;        
        setLastMilestoneHeight(height)
    }

    const getMilestoneView = (status: MILESTONE_STATUS, milestoneNumber: number) => {        
        switch(status) {
            case MILESTONE_STATUS.COMPLETED: 
                                            return <CompletedMilestone />
            case MILESTONE_STATUS.IN_PROGRESS: 
                                            return <InprogressMilestone />
            case MILESTONE_STATUS.NOT_STARTED: 
                                            return <NotStartedMilestone />
        }
    }
    
    return(
        <View onLayout={getViewHeight} style={styles.Container}>
            {
                arr.map((item, index) => {                    
                    // const status = MILESTONE_STATUS.IN_PROGRESS                    
                    return(
                        <View onLayout={(event: LayoutChangeEvent) => index === (arr.length - 1) ?  getLastMilestoneHeight(event) : null} style={styles.MilestoneContainer}>
                            <View>
                                {statusView[item.status]}
                            </View>
                            {getMilestoneView(item.status, index + 1)}
                        </View> 
                    )
                })
            }
        </View>
    )
})