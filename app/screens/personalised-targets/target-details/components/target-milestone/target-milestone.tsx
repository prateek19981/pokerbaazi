import React,{useEffect, useState} from 'react'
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
    eligibleCoins: number
}

export const TargetMilestone = React.forwardRef((props: TargetMilestoneProps, ref) => {
    const {setMilestoneHeight, setLastMilestoneHeight, milestones = [], eligibleCoins =0 } = props

    const [chasingMilestone, setChasingMilestone] = useState(null)
    const progressBarWidth  = 0    

    useEffect(() => {
        if(milestones) {
            getChasingMilestoneIndex()
        }
    }, [eligibleCoins, milestones])

    const getChasingMilestoneIndex = () => {
        const chasingMilestone = eligibleCoins ?  milestones.find(item => item.coins > eligibleCoins) : milestones?.[0]?.milestoneId || 0
        setChasingMilestone(chasingMilestone || '')
    }

    const getMilestoneStatus = (milestone: any) => {
        if(milestone.coins <= eligibleCoins) {
            return MILESTONE_STATUS.COMPLETED
        }
        if(chasingMilestone?.milestoneId === milestone.milestoneId){
            return MILESTONE_STATUS.IN_PROGRESS
        }
        return MILESTONE_STATUS.NOT_STARTED
    }

    console.log(" chasinMilestones ===>", chasingMilestone);
    console.log(" milestones ===> ", milestones);
    
    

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

    const getMilestoneView = (status: MILESTONE_STATUS, milestoneNumber: number, milestoneData) => {        
        switch(status) {
            case MILESTONE_STATUS.COMPLETED: 
                                            return <CompletedMilestone milestoneData={milestoneData}/>
            case MILESTONE_STATUS.IN_PROGRESS: 
                                            return <InprogressMilestone milestoneData={milestoneData} eligibleCoins={eligibleCoins} />
            case MILESTONE_STATUS.NOT_STARTED: 
                                            return <NotStartedMilestone milestoneData={milestoneData} />
        }
    }
    
    return(
        <View onLayout={getViewHeight} style={styles.Container}>
            {
                milestones.map((item, index) => { 
                    const status =  getMilestoneStatus(item)                  
                    return(
                        <View onLayout={(event: LayoutChangeEvent) => index === (milestones.length - 1) ?  getLastMilestoneHeight(event) : null} style={styles.MilestoneContainer}>
                            <View>
                                {statusView[status]}
                            </View>
                            {getMilestoneView(status, index + 1, item)}
                        </View> 
                    )
                })
            }
        </View>
    )
})