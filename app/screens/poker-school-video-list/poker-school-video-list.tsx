import React, { useEffect } from 'react'
import { ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { GenericErrorLottie, PokerSchoolLessonCard } from '@components'

import { styles } from './poker-school-video-list.style'
import { translate } from '@translate'
import { images } from '@utils'

export interface VideoListProps {
  title?: string
}

export const PokerSchoolVideoList: React.FunctionComponent<VideoListProps> = observer(() => {

  const store = useStores()
  const navigation = useNavigation()
  const { videoProgress, videos, chapterDetails, getVideoProgress, } = store.PokerSchoolStore.Courses

  const onPress = (item) => navigation.navigate('PokerSchoolVideoPlayer', {
    id: item.id,
    title: item.title,
    description: item.description,
    videoURL: item.url.split('v=')[1],
    list: chapterDetails.videoAndQuiz,
  })

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`pokerSchoolEmptyMessage.noDataFound`)}
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={true}
    />
  )

  return (
    <View style={styles.Container}>
      <ScrollView alwaysBounceVertical={true}>
        {videos.length ? videos.map((item, index) => {
          return <PokerSchoolLessonCard key={index}
            lessonTitle={item.description}
            lessonNumber={item.title}
            duration={item.duration}
            source={{ uri: item.thumbnail }}
            videoStatus={store.PokerSchoolStore.Courses.getVideoStatus(item.id)}
            onPress={() => onPress(item)} />
        }
        ) : <View style={styles.EmptyStateMessage}>{listEmptyComponent()}</View>
        }
      </ScrollView>
    </View>
  )
})
