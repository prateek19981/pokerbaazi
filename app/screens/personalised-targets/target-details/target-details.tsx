import React, { useRef, useState } from 'react'
import {View, Text, LayoutChangeEvent} from 'react-native'

import { CustomImage, CustomImageBackground, CustomTouchableOpacity, ScreenHeader } from '@components'
import { images } from '@utils'
import {styles} from './target-details.styles'
import { TargetProgressBar } from './components/target-progress-bar/target-progress-bar'
import { TargetMilestone } from './components/target-milestone/target-milestone'
import { useNavigation, useRoute } from '@react-navigation/native'

export enum MILESTONE_STATUS {
    COMPLETED = 'completed',
    IN_PROGRESS = 'inProgress',
    NOT_STARTED = 'notStarted'
}

type TargetDetailsProps = {
    route: {params: {targetId: number | string}}
}

const data = {
    "targetId": 12,
    "targetName":"Hold'em 10/25, 50/100, 100/200",
    "milestones":[
        {
            "milestoneId":1,
            "hands": 0,
            "coins": 21,
            "prizes": {
                "rcc" : 500,
                "rcb": 200,
                "tournament": "GTD BLA AB",
                "commission": 300 
            },
            "totalClaimedPrizeAmount":115,
            "totalCoinsSpent": 105,
            "claimCount":5
        },
        {
            "milestoneId":2,
            "hands": 20,
            "coins": 21,
            "prizes": {
                "rcc" : 500,
                "rcb": 200,
                "tournament": "GTD BLA VV",
                "commission": 300 
            },
            "totalClaimedPrizeAmount":115,
            "totalCoinsSpent": 105,
            "claimCount":5
        }
    ],
    "fromDate": "2022-08-16 15:54:27",
    "toDate": "2022-08-16 20:54:27",
    "totalClaimsCount": 15,
    "totalClaimedPrizeAmount": 315,
    "totalCoinsEarned": 1000,
    "totalCoinsConsumed": 1000,
    "isExpired": true
}

export const TargetDetails = (props: TargetDetailsProps) => {
    const {targetId = 0} = props.route.params
    const progressBarDimensions = useRef({width: 0, height: 0})

    const [milestoneHeight, setMilestoneHeight] = useState(0)
    const [lastMilestoneHeight, setLastMilestoneHeight] = useState(0)

    const navigation = useNavigation()

    const getLayout = (event: LayoutChangeEvent ) => {
        const {width, height} = event.nativeEvent.layout;
        progressBarDimensions.current.width = width
        progressBarDimensions.current.height = height
    }

    const handleOnPress = () => {
        navigation.navigate('ClaimedDetails', {targetId})
    }
    
    return(
        <CustomImageBackground source={images['target_details_bg']} style={styles.ImageBackground}>
            <ScreenHeader containerStyle={styles.Header} title={'Target Details'} />
           <View style={styles.ExpiringContainer}>
                <CustomImage source={images['close_circle_icon']} style={styles.CloseIcon} />
               <Text style={styles.ExpiringText}>
                    Expiring in <Text style={styles.ExpiryText}>{`10 days 00:45 min`}</Text>
               </Text>
            </View>
            <View style={styles.EligibleContainer}>
                <Text style={styles.EligibleText}>
                    ELIGIBLE COINS
                </Text>
                <View style={styles.TargetCoinContainer}>
                    <CustomImage source={images['target_coins']} style={styles.TargetCoinImage} />
                    <Text style={styles.TargetText}>
                        50,000
                    </Text>
                </View>
                <View style={styles.ClaimContainer}>
                    <View style={styles.PrizeContainer}>
                        <Text style={styles.PrizeText}>
                            0
                        </Text>
                        <Text style={styles.PrizeClaimTitle}>
                            Prize claimed
                        </Text>
                    </View>
                    <View style={styles.TotalClaimContainer}>
                        <Text style={styles.PrizeText}>
                            25
                        </Text>
                        <Text style={styles.PrizeClaimTitle}>
                            Total Claims Done
                        </Text>
                    </View>
                </View>
            </View>
            <View style={styles.ContentContainer}>
                <View style={styles.ProgressContainer}>
                    <View onLayout={getLayout}>
                        <TargetProgressBar 
                            progressBarHeight={milestoneHeight} 
                            lastMilestoneHeight={lastMilestoneHeight} 
                        />
                    </View>
                    <View style={styles.MilestoneContainer}>
                        <TargetMilestone 
                            ref={progressBarDimensions} 
                            setMilestoneHeight={setMilestoneHeight} 
                            setLastMilestoneHeight={setLastMilestoneHeight}
                            milestones={data?.milestones ?? []} 
                        />
                    </View>
                </View>
                <View>
                    <CustomTouchableOpacity onPress={handleOnPress} style={styles.ViewDetailsButton}>
                        <Text style={styles.ViewDetailsText}>
                            VIEW DETAILS
                        </Text>
                        <CustomImage resizeMode={'contain'} source={images['thin_arrow_down']} style={styles.ViewDetailsIcon} />
                    </CustomTouchableOpacity>
                </View>
                <CustomTouchableOpacity onPress={null} style={styles.TermsConditionsContainer}>
                    <Text style={styles.TncText}>
                        Terms and conditions
                    </Text>
                    <CustomImage resizeMode={'contain'} source={images['thin_arrow_down']} style={styles.TncIcon} />
                </CustomTouchableOpacity>
            </View> 
        </CustomImageBackground>
    )
}