import React, { useRef } from 'react'
import { View, Text } from 'react-native'

import { addKLCToNumber, images } from '@utils'
import { CustomImage, CustomTouchableOpacity } from '@components'
import { styles } from './milestone.styles'
import { useStores } from '@models'
import { translate } from '@translate'
import { getMilestoneSvg } from './get-milestone'

type CompletedMilestoneProps = {
    milestoneData: any
}

export const CompletedMilestone = (props: CompletedMilestoneProps) => {
  const store = useStores()

  const { setClaimModalVisible, setMilestoneClaimId } = store.PersonalisedTargetStore

  const { milestoneData = {} } = props
  const {
    claimCount = 0,
    commission = 0,
    tournament = "",
    rcb = 0,
    rcc = 0,
    milestoneId = 0
  } = milestoneData

  const handleTargetClaimPress = () => {
    setClaimModalVisible(true)
    setMilestoneClaimId(milestoneId)
  }

  return (
        <View style={styles.CompletedContainer}>
            <View style={styles.CompletedAbsoluteContainer}/>
            <View style={styles.CompletedTooltipPoint}/>
            <View style={styles.CompletedContentContainer}>
                <View>
                    {getMilestoneSvg(milestoneId, styles.MilestoneStyle)}
                    <Text style={styles.TargetCompletedText}>
                        {translate('personalisedTarget.completedTargetMilestoneText')}
                    </Text>
                    {
                        rcc
                          ? <View style={styles.CompletedPrizeContainer}>
                            <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
                            <Text numberOfLines={1} style={styles.PrizeText}>
                                {`${rcc.toString().length <= 3 ? rcc : addKLCToNumber(rcc)} Real Cash Commission`}
                            </Text>
                        </View> : null
                    }
                    {
                        rcb
                          ? <View style={styles.CompletedPrizeContainer}>
                            <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
                            <Text numberOfLines={1} style={styles.PrizeText}>
                                {`${rcb.toString().length <= 3 ? rcb : addKLCToNumber(rcb)} Real Cash Bonus`}
                            </Text>
                        </View> : null
                    }
                    {
                        tournament
                          ? <View style={styles.CompletedPrizeContainer}>
                            <CustomImage resizeMode={'contain'} source={images['image_prize_ticket_icon']} style={styles.MoneyIcon} />
                            <Text numberOfLines={1} style={styles.PrizeText}>
                                {`TICKET: ${tournament}`}
                            </Text>
                        </View> : null
                    }
                    {
                        commission
                          ? <View style={styles.CompletedPrizeContainer}>
                            <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
                            <Text numberOfLines={1} style={styles.PrizeText}>
                                {`${commission.toString().length <= 3 ? commission : addKLCToNumber(commission)} Commission`}
                            </Text>
                        </View> : null
                    }
                </View>
                <View style={styles.ClaimContainer}>
                    <Text style={styles.ClaimedText}>
                        {`CLAIMED: ${claimCount || 0}`}
                    </Text>
                    <CustomTouchableOpacity onPress={handleTargetClaimPress} style={styles.ClaimButton}>
                        <View style={styles.ClaimCutView} />
                        <Text style={styles.ClaimText}>
                            CLAIM
                        </Text>
                    </CustomTouchableOpacity>
                </View>
            </View>
            <View style={styles.CompletedBottomCutView} />
        </View>
  )
}
