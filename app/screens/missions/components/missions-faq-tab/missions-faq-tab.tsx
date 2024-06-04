import React, { memo } from 'react'
import { styles } from './missions-faq-tab.styles'
import { ScrollView } from 'react-native'
import { useStores } from '@models'
import { TRACK_EVENTS } from '@utils'
import { HomeScreenFaq } from '../../../lobby-home/components'

export const MissionsFaqTab = memo(() => {
  const store = useStores()
  const { missionsConfig } = store.AppStaticConfigStore || {}

  return (
    <ScrollView contentContainerStyle={styles.FAQContainer}>
      <HomeScreenFaq faqConfig={missionsConfig} faqEventName={TRACK_EVENTS.MISSIONS_FAQ_CLICKED} />
    </ScrollView>
  )
})
