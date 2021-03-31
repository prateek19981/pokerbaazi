import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Device } from '@utils'
import { observer } from 'mobx-react-lite'
import { ScreenHeader } from '@components'
import { styles } from './special-series-offers.style'

export interface SpecialSeriesOffersProps {}

export const SpecialSeriesOffers: React.FunctionComponent<SpecialSeriesOffersProps> = observer(() => {

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
    </SafeAreaView>
  )
})
