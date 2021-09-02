import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { View, ScrollView, Alert, FlatList } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, Carousel, LoadProgress, Pagination, ScreenHeader, StatusBar } from '@components'
import { CustomSvg, DATE_FORMAT, transformDateTime } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'

import { Feeds } from '../../poker-school/components/feeds'
import { HomeFreeLessons, HeaderSection, Quiz } from '../../poker-school/components'
import { HomeCourseCard } from '../../poker-school/components/home-course-card/home-course-card'
import { PromotionalCard } from '../../poker-school/components/promotional-card/promotional-card'
import { TinyCard } from '../lobby-home/components'

import { styles, tinyCarousel } from './poker-school-home.styles'

export interface SchoolHomeProps {}

const screenId = 'SchoolHome'

export const PokerSchoolHome: FunctionComponent<SchoolHomeProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const isFocused = useIsFocused()

  const flatListRef = React.useRef(null)
  const [isLoading, setIsLoading] = useState(true)

  const {
    homeScreenOrder,
    homeScreenLiveStream,
    homeScreenCourses,
    homeScreenFreeLessons,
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

  useEffect(() => {
    return navigation.addListener('tabPress', () => flatListRef.current?.scrollToIndex({ index: 0 }))
  }, [navigation])

  const renderTinyPagination = useRef(({ data, animatedIndex }) => <Pagination animatedIndex={animatedIndex}
    total={data.length} />).current

  const renderTinyItem = useRef(({ item }) => { return (<TinyCard preset={item} />) }).current

  const quizNavigationHandler = (quizId, quizList) => {
    store.PokerSchoolStore.Quiz.updateActiveList(quizList)
    if (userQuizzesResponses[quizId]?.status === 'completed') {
      navigation.navigate('PokerSchoolScores', { goBackRoute: 'SchoolHome', quizId })
    } else {
      navigation.navigate('PokerSchoolQuestionnaire', { goBackRoute: 'PokerSchoolScores', quizId })
    }
  }

  const onPressHomeCourse = (course) => navigation.navigate('PokerSchoolIndividualCourse', { courseId: course.courseId })

  const onPressFreeLesson = (lesson) => navigation.navigate('PokerSchoolVideoPlayer', {
    id: lesson.lessonId,
    title: lesson.title,
    description: lesson.description,
    videoURL: lesson.videoURL.split('v=')[1],
    list: homeScreenFreeLessons,
  })

  const LiveStream = () => {
    return (
      <>
        {
          homeScreenLiveStream.map((liveStream) =>
            <Feeds
              key={liveStream.streamId}
              title={liveStream.title}
              tag={liveStream.tags.tag2}
              broadcastDate={transformDateTime(liveStream.dateTime, DATE_FORMAT.dddd_MMMM_Do_YYYY, DATE_FORMAT.DD_MMM_YYYY)}
              broadcastTime={transformDateTime(liveStream.dateTime, DATE_FORMAT.HH_mm_ss, DATE_FORMAT.h_mm_A)}
              thumbnailSource={{ uri: liveStream.thumbnail }} />,
          )
        }
      </>
    )
  }

  const QuizHome = () => {
    return (
      <>
        <HeaderSection title={'Free Quiz'} navigationScreen={'PokerSchoolQuiz'} />
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          <View style={styles.BlankView} />
          {
            homeScreenQuizzes.map((quizzes) =>
              <Quiz title={quizzes.quizTitle}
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
        <ScrollView horizontal={true}
          showsHorizontalScrollIndicator={false}
          persistentScrollbar={true}
          focusable={true}>
          <View style={styles.BlankView} />
          {
            homeScreenCourses.map((course) =>
              <HomeCourseCard title={course.name}
                language={'English, Hindi'}
                thumbnailSource={{ uri: course.thumbnail }}
                videoCount={course.videoCount}
                quizCount={course.quizCount}
                proficiency={course.type}
                onPress={() => onPressHomeCourse(course)}
                key={course.courseId}
              />,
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
            <HomeFreeLessons
              key={lesson.lessonId}
              thumbnailSource={{ uri: lesson.thumbnail }}
              title={lesson.title}
              duration={lesson.duration}
              gameType={lesson.gameType}
              audience={lesson.audience}
              lesson={() => onPressFreeLesson(lesson)}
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
        <PromotionalCard data={homeScreenBanners} onPress={() => Alert.alert('To be discuss')} />
      </View>
    )
  }

  const renderItem = ({ item }) => {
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
            ref={flatListRef}
            keyExtractor={(item, index) => `${item}-${index}`}
            data={homeScreenOrder}
            renderItem={renderItem}
          />
      }
    </View>
  )
})
