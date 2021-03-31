import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Device } from '@utils'
import { observer } from 'mobx-react-lite'
import { ScreenHeader } from '@components'
import { styles } from './special-series-schedule.style'

export interface SpecialSeriesScheduleProps {}

export const SpecialSeriesSchedule: React.FunctionComponent<SpecialSeriesScheduleProps> = observer(() => {

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
    </SafeAreaView>
  )
})
