import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Device } from '@utils'
import { observer } from 'mobx-react-lite'
import { CustomImage, ScreenHeader } from '@components'
import { styles } from './special-series-leaderboard.style'
import FastImage from 'react-native-fast-image'

export interface SpecialSeriesLeaderboardProps {}

export const SpecialSeriesLeaderboard: React.FunctionComponent<SpecialSeriesLeaderboardProps> = observer(() => {

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
      <CustomImage
        resizeMode={FastImage.resizeMode.contain}
        style={styles.MainBanner}
        source={{ uri: 'https://mobile.alphabetabox.com/config/special-series/assets/ss-others-main-banner.png?V=10' }}
      />
    </SafeAreaView>
  )
})
