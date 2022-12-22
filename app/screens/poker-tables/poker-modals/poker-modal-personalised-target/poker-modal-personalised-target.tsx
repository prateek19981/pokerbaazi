import {
  CustomImage,
  CustomImageBackground,
  CustomText,
  CustomTouchableOpacity,
  PersonalisedTargetsPrizeItem,
  PersonalisedTargetsProgressBar,
  SwipeModal,
} from '@components'
import { addCommasToNumber, fixedToDecimal, images } from '@utils'
import { View } from 'react-native'
import React, { forwardRef, useImperativeHandle, useMemo, useRef } from 'react'
import { useTheme } from '@theme'
import { makeStyles } from './poker-modal-personalised-target.styles'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { translate } from '@translate'
import { useNavigation } from '@react-navigation/native'

interface PokerModalPersonalisedTargetProps {}

export const PokerModalPersonalisedTarget = observer(forwardRef((props: PokerModalPersonalisedTargetProps, ref) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const navigation = useNavigation()
  const { personalisedTargetTableModalData = {} } = store.UserStore
  const { activeMilestone, totalEligibleCoins, targetId } = personalisedTargetTableModalData || {}
  const [percentageCompleted, coinsToEarn] = useMemo(() => {
    const progressPercentage = totalEligibleCoins < activeMilestone?.coins
      ? Math.max(Math.min(100 * (totalEligibleCoins / activeMilestone?.coins), 99.99), 0)
      : 100
    const coinsLeftToEarn = activeMilestone?.coins - totalEligibleCoins

    return [
      fixedToDecimal(progressPercentage, 2, true),
      Math.max(coinsLeftToEarn, 0)
    ]

  }, [personalisedTargetTableModalData])

  const handleClaimButtonClick = () => {
    navigation.navigate('PersonalisedTargetDetails', { targetId })
  }

  const personalisedTargetRef = useRef(null)
  const arrowButtonRef = useRef(() => null)

  const show = () => {
    personalisedTargetRef.current?.show()
  }
  const hide = () => {
    ref?.current?.arrowButtonRef?.current()
    personalisedTargetRef.current?.hide()
  }

  useImperativeHandle(ref, () => ({ show, hide, arrowButtonRef }))

  return (
    <SwipeModal
      enableSwipe={true}
      onModalHide={hide}
      onBackdropPress={hide}
      showHeader={false}
      ref={personalisedTargetRef}
      slideDirection={'left'}
      containerStyle={styles.ModalContainerStyle}
      animationOffset={-1000} tag={''} >
      <View style={styles.Container}>
       <CustomImageBackground style={styles.Background} source={images['image_popup_bg']} resizeMode={'cover'}>
         <View style={styles.InnerContainer}>
           <View style={styles.TopContainer}>
             <CustomImage source={images['image_money_bag']} style={styles.MoneyBagIcon} resizeMode={'cover'} />
             <CustomText numberOfLines={2} style={styles.HeaderText}>{`You are just ${fixedToDecimal(coinsToEarn, 2, false, true)} coins\n`}
               <CustomText style={styles.SubText}>{translate(`personalisedTarget.awayFromRewards`)}</CustomText>
             </CustomText>
           </View>
           <View style={styles.ProgressContainer}>
             <PersonalisedTargetsProgressBar progressPercentage={percentageCompleted} />
             {percentageCompleted < 100 ? (
               <View style={styles.ProgressContentContainer}>
                 <CustomText style={styles.EarnText}>{`${fixedToDecimal(percentageCompleted, 2, true, false)}% completed. Earn`}</CustomText>
                 <CustomImage resizeMode={'contain'} source={images.money_coin} style={styles.InProgressMoneyCoin} />
                 <CustomText style={styles.InProgressMoreCoinText}>
                   {`${addCommasToNumber(fixedToDecimal(coinsToEarn, 2, true))} more coins `}
                 </CustomText>
                 <CustomText style={styles.EarnText}>to win prize.</CustomText>
               </View>
             ) : (
               <View style={styles.ProgressContentContainer}>
                 <CustomText style={styles.EarnText}>
                   {`${fixedToDecimal(percentageCompleted, 0, true)}% completed.`}
                 </CustomText>
               </View>
             )}
           </View>
           <View style={styles.MilestoneRewards}>
             <CustomText style={styles.MilestoneRewardHeader}>{translate(`personalisedTarget.nextMilestoneRewards`)}</CustomText>
             {activeMilestone?.prizes?.map((prize, index) => (
               <PersonalisedTargetsPrizeItem
                 key={`prize-${index}`}
                 prize={prize}
                 containerStyle={styles.PrizeContainer}
                 textStyle={styles.PrizeText}
                 imageStyle={styles.MoneyIcon}
                 tourneyDateTextStyle={styles.TourneyDate}
                 numberOfLines={3}
                 showFullTitle={true}
               />
             ))}
           </View>
           <CustomTouchableOpacity onPress={handleClaimButtonClick} style={styles.ClaimButton}>
             <CustomText style={styles.ClaimText}>{translate(`personalisedTarget.claimButtonTitle`)}</CustomText>
           </CustomTouchableOpacity>
         </View>
       </CustomImageBackground>
      <CustomTouchableOpacity onPress={hide} style={styles.ArrowContainer}>
        <CustomImage source={images['image_forward_arrow']} resizeMode={'cover'} style={styles.ArrowIcon} />
      </CustomTouchableOpacity>
      </View>
    </SwipeModal>
  )
})
)
