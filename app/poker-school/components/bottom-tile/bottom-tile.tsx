import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'

import { Icon } from '@theme'
import { Device, images } from '@utils'
import { CustomImage, CustomSafeAreaView } from '@components'

import { styles } from '../bottom-tile/bottom-tile.styles'

interface BottomTileProps {
  item: any
  onPress: () => void
}

export const BottomTile: React.FunctionComponent<BottomTileProps> = props => {

  const { onPress, item } = props

  return <CustomSafeAreaView edges={Device.isIOS ? ['bottom'] : []}>
    <TouchableOpacity style={styles.StickyBottom} activeOpacity={0.6} onPress={onPress}>
      <View style={styles.Container}>
        <CustomImage source={images['image_quiz_placeholder']} style={styles.Image} />
        <Text style={styles.Title} ellipsizeMode={'tail'}>{item.quizTitle}</Text>
      </View>
      <Icon name={'table-arrow-down'} style={styles.ArrowIcon} />
    </TouchableOpacity>
  </CustomSafeAreaView>
}
