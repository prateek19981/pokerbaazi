import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { Alert, FlatList, RefreshControl, ScrollView, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CardView,
  Carousel,
  GenericErrorLottie,
  HeaderSection,
  LoadProgress,
  Pagination,
  PokerSchoolFeedsCard,
  PokerSchoolHomeCourseCard,
  PokerSchoolHomeFreeLessons,
  PokerSchoolPromotionalCard,
  PokerSchoolQuizCard,
  ScreenHeader,
  StatusBar,
} from '@components'
import { CustomSvg, DATE_FORMAT, images, transformDateTime } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'

import { TinyCard } from '../lobby-home/components'

import { styles, tinyCarousel } from './poker-school-home.styles'
import { translate } from '@translate'

export interface SchoolHomeProps {}

const screenId = 'SchoolHome'

export const PokerSchoolHome: FunctionComponent<SchoolHomeProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const isFocused = useIsFocused()

  const flatListRef = React.useRef(null)
  const [isLoading, setIsLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const {
    homeScreenOrder,
    homeScreenLiveStream,
    homeScreenCourses,
    homeScreenFreeLessons,
    homeScreenFeeds,
    homeScreenQuizzes,
    homeScreenBanners,
  } = store.PokerSchoolStore.Home
  const { userQuizzesResponses } = store.PokerSchoolStore.Quiz
  const { avatarImage } = store.AuthStore

  const tinyCarouselData = Object.keys(store?.AppConfigStore?.tinyCarousel || {})

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.PokerSchoolStore.fetchUserProgress(screenId)
      await store.PokerSchoolStore.Home.fetchSchoolHomeScreen(screenId)
      setIsLoading(false)
    })()
  }, [])

  const onRefresh = async () => {
    setRefreshing(true)
    await store.PokerSchoolStore.fetchUserProgress(screenId)
    await store.PokerSchoolStore.Home.fetchSchoolHomeScreen(screenId)
    setRefreshing(false)
  }

  useEffect(() => {
    return navigation.addListener('tabPress', () => homeScreenOrder.length && flatListRef.current?.scrollToIndex({ index: 0 }))
  }, [navigation])

  const renderTinyPagination = useRef(({ data, animatedIndex }) => <Pagination animatedIndex={animatedIndex}
    total={data.length} />).current

  const renderTinyItem = useRef(({ item }) => { return (<TinyCard preset={item} />) }).current

  const quizNavigationHandler = (quizId, quizList) => {
    store.PokerSchoolStore.Courses.updateActiveList(quizList, 'freeQuiz')
    const routeParams = { goBackRoute: 'PokerSchoolHome', quizId }
    if (userQuizzesResponses[quizId]?.status === 'completed') {
      navigation.navigate('PokerSchoolScores', routeParams)
    } else {
      navigation.navigate('PokerSchoolQuestionnaire', routeParams)
    }
  }

  const onPressHomeCourse = (course) => navigation.navigate('PokerSchoolIndividualCourse', { courseId: course.courseId })

  const onPressFreeLesson = (lessonId, lessonList) => {
    store.PokerSchoolStore.Courses.updateActiveList(lessonList)
    navigation.navigate('PokerSchoolVideoPlayer', { id: lessonId })
  }

  const LiveStream = () => {
    return (
      <>
        {
          homeScreenLiveStream.map((liveStream) =>
            <PokerSchoolFeedsCard
              key={liveStream.streamId}
              title={liveStream.title}
              proficiency={liveStream.tags[0]}
              language={liveStream.tags[1]}
              isActive={liveStream.isActive}
              videoURL={liveStream.videoId}
              broadcastDate={liveStream.dateTime} // transformDateTime(liveStream.dateTime, DATE_FORMAT.dddd_MMMM_Do_YYYY, DATE_FORMAT.DD_MMM_YYYY)}
              broadcastTime={liveStream.dateTime} // transformDateTime(liveStream.dateTime, DATE_FORMAT.HH_mm_ss, DATE_FORMAT.h_mm_A)}
              thumbnailSource={liveStream.thumbnail}/>,
          )
        }
      </>
    )
  }

  const QuizHome = () => {
    return (
      <>
        <HeaderSection title={'Free Quiz'} navigationScreen={'PokerSchoolFreeQuizzes'} />
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          <View style={styles.BlankView} />
          {
            homeScreenQuizzes.map((quizzes) =>
              <PokerSchoolQuizCard title={quizzes.quizTitle}
                question={quizzes.questionCount}
                quizStatus={store.PokerSchoolStore.Quiz.getQuizStatus(quizzes.quizId)}
                key={quizzes.quizId}
                tileStyle={styles.QuizTile}
                onPress={() => quizNavigationHandler(quizzes.quizId, homeScreenQuizzes)}
              />,
            )
          }
        </ScrollView>
      </>
    )
  }

  const CourseHome = () => {
    return (
      <>
        <HeaderSection title={'Courses'} navigationScreen={'PokerSchoolCourses'} />
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          persistentScrollbar={true}
          focusable={true}>
          <View style={styles.BlankView} />
          {
            homeScreenCourses.map((course) =>
              <PokerSchoolHomeCourseCard title={course.name}
                language={'English'}
                thumbnailSource={course.thumbnail}
                videoCount={course.videoCount}
                quizCount={course.quizCount}
                proficiency={course.type}
                onPress={() => onPressHomeCourse(course)}
                key={course.courseId}
              />
            )
          }
        </ScrollView>
      </>
    )
  }

  const FreeLessonHome = () => {
    return (
      <>
        <HeaderSection title={'Free Lessons'} navigationScreen={'PokerSchoolFreeLessons'} />
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          <View style={styles.BlankView} />
          {homeScreenFreeLessons.map((lesson) =>
            <PokerSchoolHomeFreeLessons
              key={lesson.lessonId}
              thumbnailSource={lesson.thumbnail}
              title={lesson.title}
              duration={lesson.duration}
              gameType={lesson.gameType}
              audience={lesson.audience}
              lesson={() => onPressFreeLesson(lesson.id, homeScreenFreeLessons)}
            />,
          )
          }
        </ScrollView>
      </>
    )
  }

  const BannerHome = () => {
    return (
      <View style={styles.BannerContainer}>
        <PokerSchoolPromotionalCard data={homeScreenBanners} onPress={() => Alert.alert('To be discuss')} />
      </View>
    )
  }

  const renderItem = (
    { item },
  ) => {
    switch (item) {
      case 'livestream':
        return <LiveStream />
      case 'quiz':
        return <QuizHome />
      case 'courses':
        return <CourseHome />
      case 'freelesson':
        return <FreeLessonHome />
      case 'banner':
        return <BannerHome />
      default:
        return null
    }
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
      <CustomSvg.Svg height='160' width='100%' style={styles.BackgroundImage}>
        <CustomSvg.Ellipse cx='50%' cy='70' rx='70%' ry='110' fill={colors.palette.blue04} />
      </CustomSvg.Svg>

      <ScreenHeader avatarImage={avatarImage} />

      {isFocused ? <StatusBar barStyle={'light-content'} /> : null}

      <CardView style={styles.Card}>
        {
          <Carousel
            width={tinyCarousel.width}
            itemWidth={tinyCarousel.width}
            data={tinyCarouselData}
            renderItem={renderTinyItem}
            renderPagination={renderTinyPagination}
          />
        }
      </CardView>
      {
        isLoading
          ? <LoadProgress visible={true} />
          : <FlatList
            contentContainerStyle={styles.ListContentContainer}
            ref={flatListRef}
            keyExtractor={(item, index) => `${item}-${index}`}
            data={homeScreenOrder}
            renderItem={renderItem}
            ListEmptyComponent={listEmptyComponent}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh}/>}
          />
      }
    </View>
  )
})
