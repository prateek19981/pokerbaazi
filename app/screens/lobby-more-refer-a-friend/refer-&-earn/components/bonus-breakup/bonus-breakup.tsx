import React, { Fragment } from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomTouchableOpacity } from '@components'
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
            <Text style={styles.BonusEarnedText}>{RAF_BONUS_EARNED_ACTIVITY[item.activityKey]}</Text>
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
            <Text style={styles.JourneySectionAmount}>{convertNumberToCommasKLC(item.bonusEarned)}</Text>
          </View>
          <CustomTouchableOpacity onPress={item.coinType === 'RCB' ? onPressRCBIcon : onPressCommissionIcon}>
            <Text style={styles.BonusEarnedLink}>{item.coinType}</Text>
          </CustomTouchableOpacity>
        </View>
        {index < referralCode.bonusBreakup?.length - 1 && <Text style={styles.JourneySectionAmount}>+</Text>}
      </Fragment>
    ))
  }

  return (
    <>
      <Text style={styles.BonusEarnedHeaderText}>{translate('inviteAndEarn.referAndEarn.bonusBreakupTitle')}</Text>
      <CardView style={styles.BonusEarnedSection}>
        <View style={styles.BonusEarnedBlock}>
          <Text style={styles.BonusEarnedText}>{translate('inviteAndEarn.referAndEarn.bonusEarned')}</Text>
          <View style={styles.Row}>
            <CustomImage source={images['image_money']} style={styles.MoneyImage} />
            <Text style={styles.JourneySectionAmount}>{convertNumberToCommasKLC(referralCode.bonusEarned)}</Text>
          </View>
          <Text />
        </View>
        <Text style={styles.JourneySectionAmount}>=</Text>
        {renderBonusBreakup()}
      </CardView>
    </>
  )
})

export default BonusBreakup
