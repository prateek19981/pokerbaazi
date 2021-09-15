import React, { memo, useCallback, useState } from 'react'
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { colors, Icon } from '@theme'
import { PokerSchoolFeedsCardProps } from './poker-school-feeds-card.props'
import { styles } from './poker-school-feeds-card.styles'
import { Button } from '../rn-elements'
import { CustomImageBackground } from '../custom-image-background'
import { CustomImage } from '../custom-image'
import { Device } from '@utils'
import { CustomYoutubeIframe } from '../custom-youtube-iframe'
import { translate } from '@translate'

export const PokerSchoolFeedsCard: React.FunctionComponent<PokerSchoolFeedsCardProps> = memo((props: PokerSchoolFeedsCardProps) => {
  const {
    action = () => null,
    thumbnailSource,
    broadcastDate,
    broadcastTime,
    title,
    isActive = false,
    isDisable = true,
    proficiency,
    language,
    videoURL,
  } = props

  const [playing, setPlaying] = useState(true)
  const onStateChange = useCallback(async (state) => {
    if (state === 'ended') {
      setPlaying(true)
    }
  }, [])
  const UpComingEvent = () => <View>
    <TouchableOpacity activeOpacity={isDisable ? 1 : 0.6} onPress={action} disabled={isDisable}>
      <View style={styles.BGImage}>
        <CustomImage
          style={styles.Thumbnail}
          resizeMode={'cover'}
          source={{ uri: thumbnailSource }}
        />
        <View style={styles.DetailContainer}>
          <View>
            <Text style={{ color: colors.palette.white }}>{broadcastDate}</Text>
            <Text style={{ color: colors.palette.white }}>{broadcastTime}</Text>
          </View>
          <>
            <Button
              title='Set Remainder'
              type='outline'
              buttonStyle={styles.RemainderButton}
              titleStyle={styles.RemainderText}
              icon={<Icon name='header-notification'
                size={12}
                color='white'
              />}

              iconRight={false}
            />
          </>

        </View>
      </View>

    </TouchableOpacity>

  </View>

  const LiveEvent = () => <View style={styles.YouTubeContainer}>
    <CustomYoutubeIframe
      webViewStyle={styles.WebViewStyle}
      webViewProps={{
        renderToHardwareTextureAndroid: true,
        androidLayerType:
          Platform.OS === 'android' && Platform.Version <= 22 ? 'hardware' : 'none',
      }}
      height={Device.horizontalScale(211)}
      play={playing}
      videoId={videoURL}
      onChangeState={onStateChange}
    />
    <TouchableOpacity
      // TouchableOpacity to "steal" taps
      // just cover the top 3 dots
      style={styles.CoverDot}
    />
  </View>

  return (
    <View>
      {isActive ? <LiveEvent /> : <UpComingEvent />}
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
