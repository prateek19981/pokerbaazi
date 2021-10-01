import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { Alert, Platform, Text, TouchableOpacity, View } from 'react-native'
import { colors, Icon } from '@theme'
import { PokerSchoolFeedsCardProps } from './poker-school-feeds-card.props'
import { styles } from './poker-school-feeds-card.styles'
import { Button } from '../rn-elements'
import { CustomImage } from '../custom-image'
import { DATE_FORMAT, transformDateTime } from '@utils'
import { CustomYoutubeIframe } from '../custom-youtube-iframe'
import { Reminder } from '@services'
import { useStores } from '@models'

export const PokerSchoolFeedsCard: React.FunctionComponent<PokerSchoolFeedsCardProps> = memo((props: PokerSchoolFeedsCardProps) => {
  const [playing, setPlaying] = useState(true)
  const rootStore = useStores()
  const { isPlaying } = rootStore.PokerSchoolStore.Home
  const [showError, setShowError] = useState(false)
  const {
    streamId,
    thumbnailSource,
    broadcastDate,
    broadcastTime,
    title,
    proficiency,
    language,
    videoURL,
    setShowModal,
  } = props

  const onStateChange = useCallback(async (state) => {
    if (state === 'ended') {
      setPlaying(false)
    }
  }, [])

  useEffect(() => {
    return () => {
      rootStore.PokerSchoolStore.Home.setPlayer(false)
    }
  }, [])

  const BroadCastDate = transformDateTime(broadcastDate, '', DATE_FORMAT.DD_MMM_YYYY)
  const BroadCastTime = transformDateTime(broadcastTime, '', DATE_FORMAT.h_mm_A)

  const onSetReminder = async () => {
    const result = await Reminder.getInstance().setReminder({
      eventDate: broadcastDate,
      eventTitle: title,
      streamId: streamId,
      _isUpdate: true,
    })
    const eventResult = { result, broadcastDate }
    setShowModal(eventResult)
  }

  const UpComingEvent = () =>
    <View style={styles.UpcomingEventContainer}>
      <CustomImage
        style={styles.Thumbnail}
        resizeMode={'cover'}
        source={{ uri: thumbnailSource }}
      />
      <View style={styles.DetailContainer}>
        <View>
          <Text style={styles.BroadCast}>{BroadCastDate}</Text>
          <Text style={styles.BroadCast}>{BroadCastTime}</Text>
        </View>
        <>
          <Button
            title='Set Reminder'
            type='outline'
            buttonStyle={styles.RemainderButton}
            titleStyle={styles.RemainderText}
            onPress={onSetReminder}
            icon={<Icon name='header-notification'
              size={12}
              color='white'
            />}

            iconRight={false}
          />
        </>

      </View>
    </View>

  const LiveEvent = () => <View style={styles.YouTubeContainer}>
    <CustomYoutubeIframe
      play={isPlaying}
      videoId={videoURL}
      onChangeStateCustom={onStateChange}
    />
    <TouchableOpacity
      // TouchableOpacity to "steal" taps
      // just cover the top 3 dots
      style={styles.CoverDot}
    />
  </View>

  return (
    <View style={styles.Container}>
      {videoURL?.length > 0 ? <LiveEvent /> : <UpComingEvent/>}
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
