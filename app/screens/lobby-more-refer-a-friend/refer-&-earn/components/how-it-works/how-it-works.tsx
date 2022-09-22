import React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { images } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { useTheme } from '@theme'

import { HowItWorksProps } from './how-it-works.props'
import { makeStyles } from './how-it-works.styles'

const HowItWorks: React.FunctionComponent<HowItWorksProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { setActiveTab } = props

  const { hideHowItWorksSection, showHowItWorksSection } = store.ReferralStore

  if (showHowItWorksSection) {
    return (
      <View style={styles.HowItWorksContainer}>
        <CustomText style={styles.HowItWorksHeading}>{translate('inviteAndEarn.hiw.title')}</CustomText>
        <CustomText style={styles.HowItWorksSubHeading}>
          Invite friends and <CustomText style={styles.EarnMoreText}>earn upto 1 LAC</CustomText> with their every move
        </CustomText>
        <View style={styles.HowItWorksBonusBlock}>
          <CustomImage
            source={images['image_refer_hiw_performance']}
            style={styles.HowItWorksBonusImage}
            resizeMode={'cover'}
          />
          <View>
            <CustomText style={styles.HowItWorksText}>{translate('inviteAndEarn.hiw.sectionTwoHeading')}</CustomText>
            <CustomText style={styles.HowItWorksEarningText} numberOfLines={2}>
              Continue earning upto <CustomText style={styles.EarnMoreText}>1 LAC per friend</CustomText> while they play
            </CustomText>
          </View>
        </View>
        <View style={styles.HowItWorksFooter}>
          <CustomTouchableOpacity style={styles.HowItWorksButton} onPress={hideHowItWorksSection}>
            <CustomText style={styles.HowItWorksButtonText}>{translate('inviteAndEarn.hiw.gotIt')}</CustomText>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity
            style={styles.HowItWorksButton}
            onPress={() => {
              setActiveTab('HowItWorks')
              hideHowItWorksSection()
            }}
          >
            <CustomText style={styles.HowItWorksButtonText}>{translate('inviteAndEarn.hiw.tellMeMore')}</CustomText>
          </CustomTouchableOpacity>
        </View>
      </View>
    )
  } else {
    return null
  }
})

export default HowItWorks
