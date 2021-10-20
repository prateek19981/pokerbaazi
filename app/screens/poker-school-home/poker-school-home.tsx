import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { Alert, FlatList, RefreshControl, ScrollView, Text, TouchableOpacity, View } from 'react-native'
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
  StatusBar, SwipeModal,
} from '@components'
import { CustomSvg, DATE_FORMAT, images, transformDateTime } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'

import { TinyCard } from '../lobby-home/components'

import { styles, tinyCarousel } from './poker-school-home.styles'
import { translate } from '@translate'

import ReminderAlreadySet from './assets/reminder-already-set.svg'
import ReminderError from './assets/reminder-error.svg'
import ReminderSuccess from './assets/reminder-success.svg'
import { DialogStatus } from '@constants'

export interface SchoolHomeProps {}

const screenId = 'SchoolHome'

export const PokerSchoolHome: FunctionComponent<SchoolHomeProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const isFocused = useIsFocused()

  const flatListRef = React.useRef(null)
  const [isLoading, setIsLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [modalStatus, setModalStatus] = useState(null)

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
    navigation.navigate('PokerSchoolVideoPlayer', { goBackRoute: 'PokerSchoolHome', id: lessonId })
  }

  const LiveStream = useCallback((props) => {
    const { setShowModal } = props

    return (
      <>
        {
          homeScreenLiveStream.map((liveStream, index) =>
            liveStream.isActive &&
            <PokerSchoolFeedsCard
              containerStyle={homeScreenLiveStream.length === index + 1 ? null : styles.FeedsCard}
              setShowModal={setShowModal}
              streamId={liveStream.streamId}
              key={liveStream.streamId}
              title={liveStream.title}
              proficiency={liveStream.tags[0]}
              language={liveStream.tags[1]}
              videoURL={liveStream.videoId}
              broadcastDate={liveStream.dateTime}
              broadcastTime={liveStream.dateTime}
              thumbnailSource={liveStream.thumbnail} />,
          )
        }
      </>
    )
  }, [homeScreenLiveStream])

  const QuizHome = useCallback(() => {
    return (
      <>
        <HeaderSection title={'Free Quiz'} navigationScreen={'PokerSchoolFreeQuizzes'} />
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.ScrollView}>
          {
            homeScreenQuizzes.map((quizzes) =>
              <PokerSchoolQuizCard title={quizzes.quizTitle}
                question={quizzes.questionCount}
                quizStatus={store.PokerSchoolStore.Quiz.getQuizStatus(quizzes.quizId)}
                key={quizzes.quizId}
                containerStyle={styles.QuizTile}
                onPress={() => quizNavigationHandler(quizzes.quizId, homeScreenQuizzes)}
              />,
            )
          }
        </ScrollView>
      </>
    )
  }, [homeScreenQuizzes])

  const CourseHome = useCallback(() => {
    return (
      <>
        <HeaderSection title={'Courses'} navigationScreen={'PokerSchoolCourses'} />
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          persistentScrollbar={true}
          focusable={true}
          style={styles.ScrollView}
        >
          {
            homeScreenCourses.map((course) => {
              return course.videoCount !== 0 &&
                  <PokerSchoolHomeCourseCard title={course.name}
                    language={'English'}
                    thumbnailSource={course.thumbnail}
                    videoCount={course.videoCount}
                    quizCount={course.quizCount}
                    proficiency={course.type}
                    onPress={() => onPressHomeCourse(course)}
                    key={course.courseId}
                  />
            })
          }
        </ScrollView>
      </>
    )
  }, [homeScreenCourses])

  const FreeLessonHome = useCallback(() => {
    return (
      <>
        <HeaderSection title={'Free Lessons'} navigationScreen={'PokerSchoolFreeLessons'} />
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.ScrollView}>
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
          )}
        </ScrollView>
      </>
    )
  }, [homeScreenFreeLessons])

  const BannerHome = useCallback(() => {
    return (
      <PokerSchoolPromotionalCard containerStyle={styles.PromotionalCard}
        data={homeScreenBanners}
        onPress={() => Alert.alert('To be discuss')} />
    )
  }, [homeScreenBanners])

  const getReminderPopUpIcon = (status) => {
    switch (status) {
      case 'none':
        return <ReminderAlreadySet height={76} width={76} />
      case 'failure':
        return <ReminderError height={76} width={76} />
      case 'success':
        return <ReminderSuccess height={76} width={76} />
      default:
        return <ReminderError height={76} width={76} />
    }
  }

  const getReminderPopUpText = (status) => {
    switch (status?.result) {
      case 'none':
        return {
          header: translate(`pokerSchoolStatic.reminderAlreadySet`),
          message: translate(`pokerSchoolStatic.thisReminderHasAlreadyBeenSetFor`)
            .replace('__Time__',
              transformDateTime(status?.broadcastDate, '', DATE_FORMAT.hh_mm_A_DD_MMM_YY)
            ),
        }
      case 'failure':
        return {
          header: translate(`pokerSchoolStatic.reminderNotSet`),
          message: translate(`pokerSchoolStatic.reminderCantBeSetAtThisTime`),
        }
      case 'success':
        return {
          header: translate(`pokerSchoolStatic.reminderSetSuccessfully`),
          message: translate(`pokerSchoolStatic.reminderSetSuccessfullyFor`).replace('__Time__',
            transformDateTime(status?.broadcastDate, '', DATE_FORMAT.hh_mm_A_DD_MMM_YY)
          ),
        }
      default:
        return { header: '', message: '' }
    }
  }

  const renderItem = ({ item }) => {
    switch (item) {
      case 'livestream':
        return <LiveStream setShowModal={setModalStatus} />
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

  const listItemSeparator = () => {
    return <View style={styles.ListItemSeparator}/>
  }

  return (
    <View style={styles.Container}>
      <CustomSvg.Svg height='160' width='100%' style={styles.BackgroundImage}>
        <CustomSvg.Ellipse cx='50%' cy='70' rx='70%' ry='110' fill={colors.palette.blue04} />
      </CustomSvg.Svg>
      <ScreenHeader avatarImage={avatarImage} />
      {isFocused ? <StatusBar barStyle={'light-content'} /> : null}
      <CardView style={styles.Card}>
        <Carousel
          width={tinyCarousel.width}
          itemWidth={tinyCarousel.width}
          data={tinyCarouselData}
          renderItem={renderTinyItem}
          renderPagination={renderTinyPagination}
        />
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
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            ItemSeparatorComponent={listItemSeparator}
          />
      }
      <SwipeModal
        isVisible={[DialogStatus.NONE, DialogStatus.SUCCESS, DialogStatus.FAILURE].includes(modalStatus?.result)}
        onBackdropPress={() => { setModalStatus(null) }}
        slideDirection={'top'}
        onModalHide={() => { setModalStatus(null) }}
        animationOffset={-500}
        showHeader={false}
        backdropColor={null}
      >
        <View>
          <View style={styles.AlertIconContainer}>
            {getReminderPopUpIcon(modalStatus?.result)}
          </View>
          <View style={styles.AlertInfoContainer}>
            <View style={styles.InfoContainer}>
              <Text style={styles.TitleText}>{getReminderPopUpText(modalStatus).header}</Text>
              <Text style={styles.InfoText}>{getReminderPopUpText(modalStatus).message}</Text>
              <View style={styles.ButtonWrapper}>
                <TouchableOpacity onPress={() => setModalStatus(null)}
                  style={[styles.ButtonContainer, styles.ButtonsBetweenMargin]}>
                  <Text style={styles.ButtonText}>{translate(`pokerSchoolStatic.okay`)}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </SwipeModal>
    </View>
  )
})
