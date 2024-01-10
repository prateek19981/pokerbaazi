import React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useTheme } from '@theme'

import { makeStyles } from './poker-tv-stub.styles'
import { ScreenHeader } from '@components'

export const PokerTvStub = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Poker TV'} showBackButton={false} containerStyle={styles.Header}/>
    </View>
  )
})
