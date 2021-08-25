import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from '../bottom-tile/bottom-tile.styles'
import { CustomImage } from '@components'
import { Icon } from '@theme'

interface BottomTileProps {
  title: string
  subTitle: string
  onPress: () => void
  arrowStyle?: boolean
  imgSrc?: string
}

export const BottomTile: React.FunctionComponent<BottomTileProps> = props => {

  const { title, subTitle, onPress, arrowStyle, imgSrc } = props

  return <TouchableOpacity style={styles.StickyBottom} activeOpacity={0.6} onPress={onPress}>
    <CustomImage source={{ uri: imgSrc }} style={styles.Image} />
    <View style={styles.TextContainer}>
      <Text style={styles.Title} ellipsizeMode={'tail'}>{title}</Text>
      <Text style={styles.SubTitle}>{subTitle}</Text>
    </View>
    <Icon name={'table-arrow-down'} style={arrowStyle ? styles.ArrowIcon : null} />
  </TouchableOpacity>
}
