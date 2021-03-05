import * as React from 'react'
import { View } from 'react-native'

import { HighlightActiveTableProps } from './icon-highlist-active-table.props'
import { CustomImage } from '../custom-image/custom-image'
import { images } from '@utils'
import { styles } from './icon-highlist-active-table.style'

const OpenTableIconWhite = images['image_open_table_white']
const OpenTableIconYellow = images['image_open_table_yellow']

export const IconHighlightActiveTable: React.FunctionComponent<HighlightActiveTableProps> = (props) => {
  const { icon = 'white', style, iconDirection = 'right' } = props

  const Icon = {
    white: OpenTableIconWhite,
    yellow: OpenTableIconYellow
  }

  const IconWrapperStyle = {
    left: styles.IconLeft,
    right: styles.IconRight
  }

  return (
    <View style={[styles.OpenTableIconWrapper, IconWrapperStyle[iconDirection], style]} >
      <CustomImage style={styles.Icon} source={Icon[icon]} />
    </View>
  )
}
