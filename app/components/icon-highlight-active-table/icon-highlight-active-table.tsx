import { images } from '@utils'
import * as React from 'react'
import { FC } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'

import { CustomImage, CustomImageSource } from '../custom-native-components'

import { styles } from './icon-highlist-active-table.style'

type THighlightActiveTableIconDirection = 'left' | 'right'
type THighlightActiveTableIconColor = 'white' | 'yellow'

interface HighlightActiveTableProps {
  icon: THighlightActiveTableIconColor
  style?: StyleProp<ViewStyle>
  iconDirection: THighlightActiveTableIconDirection
}

type THighlightActiveTableIcons = {
  [key in THighlightActiveTableIconColor]: CustomImageSource
}

type THighlightActiveTableStyles = {
  [key in THighlightActiveTableIconDirection]: StyleProp<ViewStyle>
}

const ICONS: THighlightActiveTableIcons = {
  white: images.image_open_table_white,
  yellow: images.image_open_table_yellow
}

const ICON_STYLES: THighlightActiveTableStyles = {
  left: styles.IconLeft,
  right: styles.IconRight
}

export const IconHighlightActiveTable: FC<HighlightActiveTableProps> = (props) => {
  const { icon = 'white', style, iconDirection = 'right' } = props

  return (
    <View style={[styles.OpenTableIconWrapper, ICON_STYLES[iconDirection], style]}>
      <CustomImage style={styles.Icon} source={ICONS[icon]} />
    </View>
  )
}
