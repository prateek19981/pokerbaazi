import React from 'react'
import { View, Text } from 'react-native'

import { addKLCToNumber, images } from '@utils'
import { CustomImage } from '@components'
import { styles } from './milestone.styles'
import { translate } from '@translate'
import { getMilestoneSvg } from './get-milestone'

type NotStartedMilestoneProps = {
    milestoneData: any
}

export const NotStartedMilestone = (props: NotStartedMilestoneProps) => {
  const { milestoneData = {} } = props
  const {
    hands = 0,
    coins = 0,
    claimCount = 0,
    commission = 0,
    tournament = "",
    rcb = 0,
    rcc = 0,
    milestoneId
  } = milestoneData
  return (
        <View style={styles.NotStartedContainer}>
            <View style={styles.NotStartedAbsoluteContainer}/>
            <View style={styles.NotStartedTooltipPoint}/>
            <View style={styles.Container}>
                    {getMilestoneSvg(milestoneId, styles.MilestoneStyle)}
                <Text style={styles.TargetCompletedText}>
                    {translate('personalisedTarget.inProgressTargetMilestoneText')}
                </Text>
                {
                    rcc
                      ? <View style={styles.NotStartedPrizeContainer}>
                        <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
                        <Text style={styles.PrizeText}>
                            {`${rcc.toString().length <= 3 ? rcc : addKLCToNumber(rcc)} Real Cash Commission`}
                        </Text>
                    </View> : null
                }
                {
                    rcb
                      ? <View style={styles.NotStartedPrizeContainer}>
                        <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
                        <Text style={styles.PrizeText}>
                            {`${rcb.toString().length <= 3 ? rcb : addKLCToNumber(rcb)} Real Cash Bonus`}
                        </Text>
                    </View> : null
                }
                {
                    tournament
                      ? <View style={styles.NotStartedPrizeContainer}>
                        <CustomImage resizeMode={'contain'} source={images['image_prize_ticket_icon']} style={styles.MoneyIcon} />
                        <Text numberOfLines={1} style={styles.PrizeText}>
                            {`TICKET: ${tournament}`}
                        </Text>
                    </View> : null
                }
                {
                    commission
                      ? <View style={styles.NotStartedPrizeContainer}>
                        <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
                        <Text style={styles.PrizeText}>
                            {`${commission.toString().length <= 3 ? commission : addKLCToNumber(commission)} Commission`}
                        </Text>
                    </View> : null
                }
            </View>
            <View style={styles.NotStartedBottomCutView} />
        </View>
  )
}
