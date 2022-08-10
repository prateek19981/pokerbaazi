import React from 'react'
import { View } from 'react-native'
import { BrowserView } from '@screens'

interface WhatAreStatsProps {

}

export const WhatAreStats: React.FunctionComponent<WhatAreStatsProps> = (props) => {
  return (
    <View style={{ height: 1000 }}>
      <BrowserView route={{
        params: {
          uri: 'https://www.google.com',
          showHeader: false,
        },
      }} />
    </View>
  )
}
