import {
  CustomImage,
  CustomImageBackground,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  PersonalisedTargetsPrizeItem,
  PersonalisedTargetsProgressBar,
  SwipeModal
} from '@components'
import { addCommasToNumber, fixedToDecimal, images } from '@utils'
import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { useTheme } from '@theme'
import { makeStyles } from './poker-modal-personalised-target.styles'
import { observer } from 'mobx-react-lite'
import { translate } from '@translate'
import { useNavigation } from '@react-navigation/native'

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface PokerModalPersonalisedTargetProps {}
interface Milestone {
  prizes: Array<{ id: number; name: string; amount: number }>
}

interface TargetDataRef {
  targetId: number
  activeMilestone: Milestone
  coinsToEarnMore: number
  milestoneProgress: number
  allMilestonesAchieved: boolean
}

export interface PersonalisedTargetRef {
  show: (targetData: TargetDataRef) => void
  hide: () => void
  arrowButtonRef: React.RefObject<() => void>
}

interface TargetRef {
  show: () => void
  hide: () => void
  setAnimationDuration: (duration: number) => void
}

export const PokerModalPersonalisedTarget = observer(
  forwardRef((props: PokerModalPersonalisedTargetProps, ref: Ref<PersonalisedTargetRef>) => {
    const { colors } = useTheme()
    const styles = makeStyles(colors)
    const navigation = useNavigation()
    const [activeMilestone, setActiveMilestone] = useState<Milestone>({ prizes: [] })
    const [coinsToEarn, setCoinsToEarn] = useState(0)
    const [percentageCompleted, setPercentageCompleted] = useState(0)
    const [targetId, setTargetId] = useState(0)
    const [allMilestonesAchieved, setAllMilestonesAchieved] = useState(false)

    const personalisedTargetRef = useRef<TargetRef>(null)
    const arrowButtonRef = useRef(() => null)

    const show = (targetData): void => {
      const { targetId, activeMilestone, coinsToEarnMore, milestoneProgress, allMilestonesAchieved } = targetData
      setActiveMilestone(activeMilestone)
      setCoinsToEarn(coinsToEarnMore)
      setPercentageCompleted(milestoneProgress)
      setTargetId(targetId)
      setAllMilestonesAchieved(allMilestonesAchieved)
      personalisedTargetRef.current?.show()
    }
    const hide = (): void => {
      ref?.current.arrowButtonRef?.current()
      personalisedTargetRef.current?.hide()
    }

    const handleClaimButtonClick = (): void => {
      if (targetId) {
        hide()
        navigation.navigate('PersonalisedTargetDetails', { targetId })
      }
    }

    useImperativeHandle(ref, () => ({ show, hide, arrowButtonRef }))

    return (
      <SwipeModal
        enableSwipe={true}
        onBackdropPress={hide}
        showHeader={false}
        ref={personalisedTargetRef}
        slideDirection={'left'}
        containerStyle={styles.ModalContainerStyle}
        animationInDuration={250}
        animationOutDuration={250}
        animationOffset={-350}
        tag={''}
      >
        <CustomView style={styles.Container}>
          <CustomImageBackground style={styles.Background} source={images.image_popup_bg} contentFit={'cover'}>
            <CustomView style={styles.InnerContainer}>
              <CustomView style={styles.TopContainer}>
                <CustomImage source={images.image_money_bag} style={styles.MoneyBagIcon} contentFit={'cover'} />
                {allMilestonesAchieved
                  ? (
                    <CustomText numberOfLines={2} style={styles.HeaderText}>
                      {translate('personalisedTarget.allMilestonesAchieved')}
                    </CustomText>
                  )
                  : (
                    <CustomText numberOfLines={2} style={styles.HeaderText}>
                      {`You are just ${coinsToEarn > 0 ? fixedToDecimal(coinsToEarn, 2, false, true) : 0} coins\n`}
                      <CustomText style={styles.SubText}>{translate('personalisedTarget.awayFromRewards')}</CustomText>
                    </CustomText>
                  )}
              </CustomView>
              <CustomView style={styles.ProgressContainer}>
                <PersonalisedTargetsProgressBar progressPercentage={percentageCompleted} />
                {percentageCompleted < 100
                  ? (
                    <CustomView style={styles.ProgressContentContainer}>
                      <CustomText
                        style={styles.EarnText}
                      >{`${fixedToDecimal(percentageCompleted, 2, true, false)}% completed. Earn `}</CustomText>
                      <CustomImage contentFit={'contain'} source={images.money_coin} style={styles.InProgressMoneyCoin} />
                      <CustomText style={styles.InProgressMoreCoinText}>
                        {`${addCommasToNumber(fixedToDecimal(coinsToEarn, 2, true))} more coins `}
                      </CustomText>
                      <CustomText style={styles.EarnText}>to win prize.</CustomText>
                    </CustomView>
                  )
                  : (
                    <CustomView style={styles.ProgressContentContainer}>
                      <CustomText style={styles.EarnText}>{`${fixedToDecimal(percentageCompleted, 0, true)}% completed.`}</CustomText>
                    </CustomView>
                  )}
              </CustomView>
              {allMilestonesAchieved
                ? (
                  <></>
                )
                : (
                  <CustomView style={styles.MilestoneRewards}>
                    {activeMilestone?.prizes?.length
                      ? (
                        <CustomText style={styles.MilestoneRewardHeader}>{translate('personalisedTarget.nextMilestoneRewards')}</CustomText>
                      )
                      : null}
                    {activeMilestone?.prizes?.map((prize, index) => (
                      <PersonalisedTargetsPrizeItem
                        key={`prize-${index}`}
                        prize={prize}
                        containerStyle={styles.PrizeContainer}
                        textStyle={styles.PrizeText}
                        imageStyle={styles.MoneyIcon}
                        tourneyDateTextStyle={styles.TourneyDate}
                        numberOfLines={3}
                        showTournamentStartDate={true}
                        showFullTitle={true}
                      />
                    ))}
                  </CustomView>
                )}
              <CustomTouchableOpacity onPress={handleClaimButtonClick} style={styles.ClaimButton}>
                <CustomText style={styles.ClaimText}>{translate('personalisedTarget.claimButtonTitle')}</CustomText>
              </CustomTouchableOpacity>
            </CustomView>
          </CustomImageBackground>
          <CustomView>
            <CustomTouchableOpacity onPress={hide} style={styles.ArrowContainer}>
              <CustomImage source={images.image_forward_arrow} style={styles.ArrowIcon} contentFit={'contain'} />
            </CustomTouchableOpacity>
          </CustomView>
        </CustomView>
      </SwipeModal>
    )
  })
)

PokerModalPersonalisedTarget.displayName = 'PokerModalPersonalisedTarget'
