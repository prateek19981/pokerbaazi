import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { View, ScrollView, RefreshControl, InteractionManager } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { Button, CustomSafeAreaView, LoadProgress, ScreenHeader, PokerSchoolCourseCard, GenericErrorLottie, ReadMoreReadLess, CustomText } from '@components'
import { Device, images, randomNumberGenerator, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'

import ChapterIcon from '../poker-school-courses/assets/chapter-icon.svg'
import QuizIcon from '../poker-school-courses/assets/quiz-icon.svg'
import Video from '../poker-school-courses/assets/video-icon.svg'

import { styles } from './poker-school-individual-course.styles'

export interface SchoolIndividualCourseProps {
  route: {
    params: {
      courseId: string
    }
  }
}

const screenId = 'PokerSchoolIndividualCourse'

export const PokerSchoolIndividualCourse: FunctionComponent<SchoolIndividualCourseProps> = observer(({ route }) => {
  const navigation = useNavigation()
  const store = useStores()
  const courseId = route.params?.courseId
  const { individualCourseDetail, currentCourseId } = store.PokerSchoolStore.Courses

  const [isLoading, setIsLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [isButtonLoading, setIsButtonLoading] = useState(false)

  const randomNumberRef = useRef(randomNumberGenerator())

  const fetchDetails = () => store.PokerSchoolStore.Courses.fetchCoursesChaptersDetails(screenId, courseId)

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      store.PokerSchoolStore.Courses.resetLearningList()
      store.PokerSchoolStore.Courses.updateCurrentCourseId(courseId)
      await fetchDetails()
      setIsLoading(false)
    })()

    return () => {
      store.PokerSchoolStore.Courses.resetChapterDetails()
    }
  }, [])

  useEffect(() => {
    InteractionManager.runAfterInteractions(async () => {
      await trackEventCleverTap(TRACK_EVENTS.POKER_SCHOOL_COURSE_CLICKED, store.AuthStore, { courseId, courseName: individualCourseDetail.name })
    })
  }, [individualCourseDetail])

  const onPress = (chapter) => {
    navigation.navigate('PokerSchoolChapter', { chapterId: chapter.chapterId })
  }

  const fetchData = async () => {
    setIsLoading(true)
    await fetchDetails()
    setIsLoading(false)
  }

  const onRefresh = async () => {
    setRefreshing(true)
    await fetchDetails()
    setRefreshing(false)
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`pokerSchoolEmptyMessage.noDataFound`)}
      lottieSource={images['image_no_data_school_' + randomNumberRef.current]}
      isLottie={false}
      isImage={true}
      actionText={translate(`pokerSchoolStatic.tryAgain`)}
      onPress={fetchData}
    />
  )

  const watchNowHandler = async () => {
    setIsButtonLoading(true)
    const videoToWatch = await store.PokerSchoolStore.Courses.getWatchedVideos()
    await store.PokerSchoolStore.Courses.fetchCourseDetails(screenId, currentCourseId)
    setIsButtonLoading(false)
    navigation.navigate('PokerSchoolVideoPlayer', { id: videoToWatch.id, goBackRoute: 'PokerSchoolIndividualCourse' })
  }

  return (
    <CustomSafeAreaView style={styles.MainContainer} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={translate(`pokerSchoolStatic.course`)}
        barStyle={'dark-content'}
        backgroundColor={colors.palette.white} />
      {
        isLoading
          ? <LoadProgress />
          : individualCourseDetail.courseId?.length > 0 ? <View style={styles.IndividualContainer}>
            <View style={styles.Container}>
              <View style={styles.TagContainer}>
                <CustomText style={styles.Tag}>{individualCourseDetail.type}</CustomText>
              </View>
              <CustomText numberOfLines={2}
                lineBreakMode={'tail'}
                style={styles.Title}>{individualCourseDetail.name}</CustomText>

              <CustomText style={styles.DescriptionTitle}>{translate('pokerSchoolStatic.description')}</CustomText>
              <ReadMoreReadLess text={individualCourseDetail?.description?.trim()} numberOfLines={2}/>
            </View>
            <ScrollView style={styles.Scroll}
              refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
              <CustomText style={styles.ChapterContains}>{translate('pokerSchoolStatic.whatGet')}</CustomText>
              <View style={styles.ContentContainer}>
                <View style={styles.ContentView}>
                  <ChapterIcon size={22} />
                  <CustomText style={styles.ContainingText}>{individualCourseDetail.chapterCount} {individualCourseDetail.videoCount > 1 ? `${translate('pokerSchoolStatic.chapters')}` : `${translate('pokerSchoolStatic.chapter')}`}</CustomText>
                </View>

                <View style={styles.ContainingTextView}>
                  <Video />
                  <CustomText style={styles.ContainingText}>{individualCourseDetail.videoCount} {individualCourseDetail.videoCount > 1 ? `${translate('pokerSchoolStatic.videos')}` : `${translate('pokerSchoolStatic.video')}`}</CustomText>
                </View>
                <View style={styles.ContainingTextView}>
                  <QuizIcon />
                  <CustomText style={styles.ContainingText}>{individualCourseDetail.quizCount} {individualCourseDetail.quizCount > 1 ? `${translate('pokerSchoolStatic.quizzes')}` : `${translate('pokerSchoolStatic.quiz')}`}</CustomText>
                </View>
              </View>
              <Button
                onPress={() => watchNowHandler()}
                title={translate(`pokerSchoolStatic.watchNow`)}
                icon={<Icon name={'play'} color={colors.palette.blue28} style={styles.PlayIcon} />}
                type={'outline'}
                titleStyle={styles.ButtonTitle}
                buttonStyle={styles.WatchButton}
                disabledStyle={styles.WatchButton}
                disabled={isButtonLoading}
                loading={isButtonLoading}
                loadingProps={{ color: colors.palette.blue28 }}
              />
              {
                individualCourseDetail.chapter?.length
                  ? <View>
                    <CustomText style={styles.ChapterHeader}>{translate('pokerSchoolStatic.chapter').toUpperCase()}</CustomText>
                    <View style={styles.ChapterContainer}>
                      {
                        individualCourseDetail.chapter.map((chapter, index) => {
                          return (
                            chapter.videoCount !== 0 &&
                            <PokerSchoolCourseCard courseTitle={chapter.chapterName}
                              onPress={() => onPress(chapter)}
                              source={chapter.chapterThumbnail}
                              videoCount={chapter.videoCount}
                              quizCount={chapter.quizCount}
                              key={index}
                            />
                          )
                        })
                      }
                    </View>
                  </View>
                  : null
              }
             </ScrollView>
          </View> : <View style={styles.EmptyStateMessage}>
            {listEmptyComponent()}
          </View>
      }
    </CustomSafeAreaView>
  )
})
