import React, { memo } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { colors, Icon } from '@theme'
import { PokerSchoolFeedsCardProps } from './poker-school-feeds-card.props'
import { styles } from './poker-school-feeds-card.styles'
import { Button } from '../rn-elements'
import { CustomImageBackground } from '../custom-image-background'

export const PokerSchoolFeedsCard: React.FunctionComponent<PokerSchoolFeedsCardProps> = memo((props: PokerSchoolFeedsCardProps) => {
  const {
    action = () => null,
    thumbnailSource,
    broadcastDate,
    broadcastTime,
    title,
    tag,
    isActive = false,
    time,
    isDisable = true,
    proficiency,
    language
  } = props

  return (
    <View>
      <TouchableOpacity activeOpacity={isDisable ? 1 : 0.6 } onPress={action} disabled={isDisable}>
        <CustomImageBackground
          style={styles.BGImage}
          resizeMode={'cover'}
          source={{ uri: thumbnailSource }}
        >
          <View style={styles.DetailContainer}>
            <View>{
              !isActive && <>
                <Text style={{ color: colors.palette.white }}>{broadcastDate}</Text>
                <Text style={{ color: colors.palette.white }}>{broadcastTime}</Text>
              </>
            }

            </View>
            <>
              {isActive ? (<Text style={styles.LiveText}>{isActive ? 'Live' : `${time}`}</Text>) : (<Button
                title='Set Remainder'
                type='outline'
                buttonStyle={styles.RemainderButton}
                titleStyle={styles.RemainderText}
                icon={<Icon name='header-notification'
                  size={12}
                  color='white'
                />}

                iconRight={false}
              />)}
            </>

          </View>
        </CustomImageBackground>
      </TouchableOpacity>
      <View style={styles.TitleContainer}>
        <View style={styles.TagContainer}>
          <Text style={styles.Tag}>{proficiency}</Text>
          <Text style={styles.Tag}>{language}</Text>
        </View>
        <Text numberOfLines={2} lineBreakMode={'tail'} style={styles.Title}>{title}</Text>
      </View>
    </View>
  )
})
