import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { Icon } from '@theme'
import { images } from '@utils'
import { CustomImage } from '../custom-image'

import { styles } from './poker-school-bottom-tile.styles'
import { PokerSchoolBottomTileProps } from './poker-school-bottom-tile.props'

export const PokerSchoolBottomTile: React.FunctionComponent<PokerSchoolBottomTileProps> = props => {

  const { onPress, item } = props

  return <TouchableOpacity style={styles.Container} activeOpacity={0.6} onPress={onPress}>
      <View style={styles.ContentContainer}>
        {item.type === 'quiz' ? (<><View style={styles.BottomTileThumbnail}><CustomImage source={images['image_quiz_placeholder']} style={styles.Image} resizeMode={'cover'} /></View>
          <Text style={styles.Title} ellipsizeMode={'tail'}>{item.quizTitle}</Text></>) : (<><View style={styles.BottomTileThumbnail}><CustomImage source={{ uri: item.thumbnail }}
            style={styles.Image} resizeMode={'stretch'}/></View>
        <View style={styles.BottomTileTextContainer}>
          <Text numberOfLines={2} style={styles.BottomTileTitle}>
          Next: {item.title}
          </Text>
          <Text numberOfLines={2} style={styles.BottomTileDescription}>
            {item.description}
          </Text>
        </View></>
        )}
      </View>
      <Icon name={'table-arrow-down'} style={styles.ArrowIcon} />
    </TouchableOpacity>
}
