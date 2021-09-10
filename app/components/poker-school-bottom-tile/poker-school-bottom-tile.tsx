import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'

import { Icon } from '@theme'
import { Device, images } from '@utils'
import { CustomImage } from '../custom-image'
import { CustomSafeAreaView } from '../custom-safe-area-view'

import { styles } from './poker-school-bottom-tile.styles'
import { PokerSchoolBottomTileProps } from './poker-school-bottom-tile.props'

export const PokerSchoolBottomTile: React.FunctionComponent<PokerSchoolBottomTileProps> = props => {

  const { onPress, item } = props

  return <CustomSafeAreaView edges={Device.isIOS ? ['bottom'] : []}>
    <TouchableOpacity style={styles.Container} activeOpacity={0.6} onPress={onPress}>
      <View style={styles.ContentContainer}>
        <CustomImage source={images['image_quiz_placeholder']} style={styles.Image} />
        <Text style={styles.Title} ellipsizeMode={'tail'}>{item.quizTitle}</Text>
      </View>
      <Icon name={'table-arrow-down'} style={styles.ArrowIcon} />
    </TouchableOpacity>
  </CustomSafeAreaView>
}
