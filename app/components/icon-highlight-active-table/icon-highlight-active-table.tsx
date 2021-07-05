import * as React from 'react'
import { View } from 'react-native'

import { HighlightActiveTableProps } from './icon-highlist-active-table.props'
import { CustomImage } from '../custom-image/custom-image'
import { images } from '@utils'
import { styles } from './icon-highlist-active-table.style'

export const IconHighlightActiveTable: React.FunctionComponent<HighlightActiveTableProps> = (props) => {
  const { icon = 'white', style, iconDirection = 'right' } = props

  const icons = {
    white: images['image_open_table_white'],
    yellow: images['image_open_table_yellow']
  }

  const iconWrapperStyle = {
    left: styles.IconLeft,
    right: styles.IconRight
  }

  return (
    <View style={[styles.OpenTableIconWrapper, iconWrapperStyle[iconDirection], style]} >
      <CustomImage style={styles.Icon} source={icons[icon]} />
    </View>
  )
}
