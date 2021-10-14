import React from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { GenericErrorLottie, PokerSchoolLessonCard } from '@components'

import { styles } from './poker-school-tab-video-list.style'
import { translate } from '@translate'
import { images, ScrollView } from '@utils'

export interface PokerSchoolTabVideoListProps {}

export const PokerSchoolTabVideoList: React.FunctionComponent<PokerSchoolTabVideoListProps> = observer(() => {

  const store = useStores()
  const navigation = useNavigation()

  // Do not remove videoStatus from below line
  const { videos, videoStatus } = store.PokerSchoolStore.Courses

  const videoNavigationHandler = (id) => {
    navigation.navigate('PokerSchoolVideoPlayer', { goBackRoute: 'PokerSchoolChapter', id })
  }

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
            source={item.thumbnail}
            videoStatus={store.PokerSchoolStore.Courses.getVideoStatus(item.id)}
            onPress={() => videoNavigationHandler(item.id)} />
        }) : <View style={styles.EmptyStateMessage}>{listEmptyComponent()}</View>}
      </ScrollView>
    </View>
  )
})
