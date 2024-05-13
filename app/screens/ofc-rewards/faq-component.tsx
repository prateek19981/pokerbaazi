import React from 'react'

import { getImage } from '@assets'
import { CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { useTheme } from '@theme'
import { makeStyles } from './faq-component.styles'
import { useNavigation } from '@react-navigation/native'
import { config } from '@config'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

export interface FAQComponentProps {
  stakeCategory: string
  points: string
}
export const FAQComponent = (props: FAQComponentProps) => {
  const { stakeCategory, points } = props
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const navigation = useNavigation()

  const store = useStores()

  const goToOfcRewardsFaq = () => {
    trackEventCleverTap(TRACK_EVENTS.OFCM_FAQS_CLICKED, store.AuthStore, { stakeCategory: stakeCategory, points: points })
    navigation.navigate('BrowserView', {
      uri: config.OFC_REWARDS_FAQ,
      title: 'Frequently Asked Questions?',
      showHeader: true,
    })
  }
  return (
    <CustomTouchableOpacity testID={'OFP_FAQ'} style={styles.FaqContainer} onPress={() => goToOfcRewardsFaq()}>
      <CustomText style={styles.FaqText}>Frequently Asked Questions (FAQs)</CustomText>
      <CustomImage style={styles.LeftIcon} source={getImage('chevron_left')} />
    </CustomTouchableOpacity>
  )
}
