import React from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { images } from '@utils'
import { useStores } from '@models'

import { makeStyles } from './how-it-works.styles'
import { HowItWorksProps } from './how-it-works.props'
import { translate } from '@translate'
import { useTheme } from '@theme'

const HowItWorks: React.FunctionComponent<HowItWorksProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { setActiveTab } = props

  const { hideHowItWorksSection, showHowItWorksSection } = store.ReferralStore

  if (showHowItWorksSection) {
    return (
      <View style={styles.HowItWorksContainer}>
        <Text style={styles.HowItWorksHeading}>{translate('inviteAndEarn.hiw.title')}</Text>
        <Text style={styles.HowItWorksSubHeading}>
          Invite friends and <Text style={styles.EarnMoreText}>earn upto 1 LAC</Text> with their every move
        </Text>
        <View style={styles.HowItWorksBonusBlock}>
          <CustomImage
            source={images['image_refer_hiw_performance']}
            style={styles.HowItWorksBonusImage}
            resizeMode={'cover'}
          />
          <View>
            <Text style={styles.HowItWorksText}>{translate('inviteAndEarn.hiw.sectionTwoHeading')}</Text>
            <Text style={styles.HowItWorksEarningText} numberOfLines={2}>
              Continue earning upto <Text style={styles.EarnMoreText}>1 LAC per friend</Text> while they play
            </Text>
          </View>
        </View>
        <View style={styles.HowItWorksFooter}>
          <CustomTouchableOpacity style={styles.HowItWorksButton} onPress={hideHowItWorksSection}>
            <Text style={styles.HowItWorksButtonText}>{translate('inviteAndEarn.hiw.gotIt')}</Text>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity
            style={styles.HowItWorksButton}
            onPress={() => {
              setActiveTab('HowItWorks')
              hideHowItWorksSection()
            }}
          >
            <Text style={styles.HowItWorksButtonText}>{translate('inviteAndEarn.hiw.tellMeMore')}</Text>
          </CustomTouchableOpacity>
        </View>
      </View>
    )
  } else {
    return null
  }
})

export default HowItWorks
