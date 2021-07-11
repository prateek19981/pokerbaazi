import * as React from 'react'
import { View } from 'react-native'

import { ScreenHeader } from '@components'
import { ReferralTopNavigator } from '../../navigation/lobby-more-refer-a-friend-navigator'

export interface ReferralProps {
  route: {
    params: {
      tab?: string
    }
  }
}

export const Referral: React.FunctionComponent<ReferralProps> = (props) => {
  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader title={'Invite & Earn'} />
      <View style={{ flex: 1, height: 43 }}>
        <ReferralTopNavigator {...props}/>
      </View>
    </View>
  )
}
