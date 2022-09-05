import React from 'react'
import {View} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'

import { CustomImage, CustomImageBackground } from '@components'
import { colors } from '@theme'
import { images } from '@utils'
import { MILESTONE_STATUS } from '../../target-details'
import {styles} from './milestone-status-view.styles'


export const useMilestoneStatusView = () => {

    const InProgressMilestoneStatus = () => (
        <View style={styles.InprogressContainer}>
            <LinearGradient 
            colors={[
                colors.palette.blue005, 
                colors.palette.blue147,
                colors.palette.blue208, 
                colors.palette.blue32A
            ]} style={styles.InprogressGradient} />
        </View>
    )

    const NotStartedMilestoneStatus = () => (
        <View style={styles.NotStartedContainer}>
            <LinearGradient
            colors={[
                colors.palette.blue005, 
                colors.palette.blue147,
                colors.palette.blue208, 
                colors.palette.blue32A
            ]}
            style={styles.NotStartedGradient} />
        </View>
    )

    const CompletedMilestoneStatus = () => (
        <View style={styles.CompletedContainer}>
            <CustomImageBackground source={images['milestone_claimed']} style={styles.CompletedBackgroundContainer}>
                <CustomImage source={images['thin_check']} style={styles.CheckIcon} />  
            </CustomImageBackground>
        </View>
    )

    

    const renderMilestoneStatusView = (milestoneStatus: MILESTONE_STATUS) => {
        switch(milestoneStatus){
            case MILESTONE_STATUS.COMPLETED : 
                                            return <CompletedMilestoneStatus />
            case MILESTONE_STATUS.IN_PROGRESS : 
                                            return <InProgressMilestoneStatus />
            case MILESTONE_STATUS.NOT_STARTED : 
                                            return <NotStartedMilestoneStatus />

        }
    }

    return [renderMilestoneStatusView]
}