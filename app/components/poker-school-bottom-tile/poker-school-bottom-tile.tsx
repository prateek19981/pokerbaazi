import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { colors, Icon } from '@theme'
import { images } from '@utils'
import { CustomImage } from '../custom-image'

import { styles } from './poker-school-bottom-tile.styles'
import { PokerSchoolBottomTileProps } from './poker-school-bottom-tile.props'
import { translate } from '@translate'

export const PokerSchoolBottomTile: React.FunctionComponent<PokerSchoolBottomTileProps> = props => {

  const { onPress, item } = props

  return <TouchableOpacity style={styles.Container} activeOpacity={0.6} onPress={onPress}>
      <View style={styles.ContentContainer}>
        {item.type === 'quiz' ? (<><View style={styles.BottomTileThumbnail}>
          <CustomImage source={images['image_quiz_placeholder']} style={styles.Image} resizeMode={'contain'} />
        </View>
          <View style={styles.BottomTileTextContainer}>
            <Text style={styles.BottomTileTitle} numberOfLines={2} ellipsizeMode={'tail'}>
              {translate(`pokerSchoolStatic.next`)}: {item.quizTitle}</Text>
          </View></>) : (<><View style={[styles.BottomTileThumbnail, { backgroundColor: colors.palette.black }]}>
            <CustomImage source={{ uri: item.thumbnail }} style={styles.Image} resizeMode={'contain'}/>
          </View>
        <View style={styles.BottomTileTextContainer}>
          <Text numberOfLines={2} style={styles.BottomTileTitle}>
            {translate(`pokerSchoolStatic.next`)}: {item.title}
          </Text>
        </View></>
        )}
      </View>
      <Icon name={'table-arrow-down'} style={styles.ArrowIcon} />
    </TouchableOpacity>
}
