import React, { Fragment } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'

import { styles } from './bonus-breakup.styles'
import { colors, Icon } from '@theme'
import { BonusBreakupProps } from './bonus-breakup.props'
import { RAF_BONUS_EARNED_ACTIVITY } from '@constants'
import { translate } from '@translate'

const BonusBreakup: React.FunctionComponent<BonusBreakupProps> = observer(props => {
  const store = useStores()
  const {
    onPressCommissionIcon,
    onPressRCBIcon,
    onPressGameplayBonusIcon,
  } = props

  const { referralCode } = store.ReferralStore

  const renderBonusBreakup = () => {
    return referralCode.bonusBreakup?.map((item, index) => (
      <Fragment key={item.activityKey}>
        <View style={styles.BonusEarnedBlock}>
          <View style={styles.Row}>
            <CustomText style={styles.BonusEarnedText}>{RAF_BONUS_EARNED_ACTIVITY[item.activityKey]}</CustomText>
            {item.activityDesc === 'Rakeback' && (
              <Icon
                name="info-icon-big"
                color={colors.palette.gray8C}
                size={8}
                style={styles.ML2}
                onPress={onPressGameplayBonusIcon}
              />
            )}
          </View>
          <View style={styles.Row}>
            <CustomImage source={images['image_money']} style={styles.MoneyImage} />
            <CustomText style={styles.JourneySectionAmount}>{convertNumberToCommasKLC(item.bonusEarned)}</CustomText>
          </View>
          <CustomTouchableOpacity onPress={item.coinType === 'RCB' ? onPressRCBIcon : onPressCommissionIcon}>
            <CustomText style={styles.BonusEarnedLink}>{item.coinType}</CustomText>
          </CustomTouchableOpacity>
        </View>
        {index < referralCode.bonusBreakup?.length - 1 && <CustomText style={styles.JourneySectionAmount}>+</CustomText>}
      </Fragment>
    ))
  }

  return (
    <>
      <CustomText style={styles.BonusEarnedHeaderText}>{translate('inviteAndEarn.referAndEarn.bonusBreakupTitle')}</CustomText>
      <CardView style={styles.BonusEarnedSection}>
        <View style={styles.BonusEarnedBlock}>
          <CustomText style={styles.BonusEarnedText}>{translate('inviteAndEarn.referAndEarn.bonusEarned')}</CustomText>
          <View style={styles.Row}>
            <CustomImage source={images['image_money']} style={styles.MoneyImage} />
            <CustomText style={styles.JourneySectionAmount}>{convertNumberToCommasKLC(referralCode.bonusEarned)}</CustomText>
          </View>
          {/* FIXME - WHY EMPTY TEXT VIEW IS ADDED HERE */}
          <CustomText />
        </View>
        <CustomText style={styles.JourneySectionAmount}>=</CustomText>
        {renderBonusBreakup()}
      </CardView>
    </>
  )
})

export default BonusBreakup
