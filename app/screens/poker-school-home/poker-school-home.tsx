import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { Animated, BackHandler, FlatList, NativeModules, RefreshControl, ScrollView, StatusBar, Text, View, Alert } from 'react-native'
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomImage,
  CustomScrollBar,
  CustomTouchableOpacity,
  HeaderAddCashButton,
  HeaderSection,
  LoadProgress,
  PokerSchoolFeedsCard,
  PokerSchoolHomeCourseCard,
  PokerSchoolHomeFreeLessons,
  PokerSchoolQuizCard,
  ScreenHeader,
  SwipeModal,
} from '@components'
import {
  AppHaptics,
  AudioPlayer,
  DATE_FORMAT,
  deeplinkNavigate,
  Device,
  initBranch,
  Storage,
  TRACK_EVENTS,
  trackCustomEventFirebase,
  trackScreenView,
  transformDateTime,
  trackPokerSchoolEvent,
} from '@utils'
import { DialogStatus, SchoolItemType, SchoolQuizVideoFinalStatus } from '@constants'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'

import ReminderAlreadySet from './assets/reminder-already-set.svg'
import ReminderError from './assets/reminder-error.svg'
import ReminderSuccess from './assets/reminder-success.svg'

import { HOME_BANNERS_MARGIN_H, makeStyles } from './poker-school-home.styles'
import { UpdateUsernameTileView } from '../lobby-home/components/update-username-tile-view/update-username-tile-view'
import { Sentry } from '@services'
import { ImageStyle } from 'react-native-fast-image'
import SectionRedirection from '../lobby-home/assets/section-redirection.svg'
import { HowToPlayTile } from '../lobby-home/components/how-to-play-tile-view/how-to-play-tile-view'

export interface SchoolHomeProps {}

const screenId = 'PokerSchoolHome'
const AnimatedFlatList = Animated.createAnimatedComponent(FlatList)

export const PokerSchoolHome: FunctionComponent<SchoolHomeProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const isFocused = useIsFocused()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isLoading, setIsLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [modalStatus, setModalStatus] = useState(null)
  const branchUnsubscribe = useRef(null)
  StatusBar.setBarStyle('dark-content', false)

  const {
    homeScreenLiveStream,
    homeScreenCourses,
    homeScreenFreeLessons,
    homeScreenQuizzes,
    homeScreenLiveStreamHeader,
    homeScreenCoursesHeader,
    homeScreenFreeLessonsHeader,
    homeScreenQuizzesHeader,
  } = store.PokerSchoolStore.Home
  const { userQuizzesResponses } = store.PokerSchoolStore.Quiz
  const { avatarImage, userNickname = '' } = store.AuthStore
  const { isUsernameChangeAllowed } = store.UserStore
  const { appSessionCount } = store.AppStateStore

  const { homeConfig } = store.AppStaticConfigStore
  const homeConfigTheme = isDark ? homeConfig?.theme?.darkTheme : homeConfig?.theme?.lightTheme
  const screenMargin = homeConfig?.theme?.screenMargin || HOME_BANNERS_MARGIN_H

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      const params = ['username_status', 'personal_info']
      await store.UserStore.getProfileDetails("Home", params)
      await store.PokerSchoolStore.fetchUserProgress()
      await store.PokerSchoolStore.fetchLastSeenCoursesComponent()
      await store.PokerSchoolStore.Home.fetchSchoolHomeScreen(screenId)
      setIsLoading(false)
    })()
  }, [])

  useEffect(() => {
    if (isFocused) {
      store.PokerSchoolStore.Courses.resetLearningList()
      store.PokerSchoolStore.Courses.resetCourseFilters()
      store.PokerSchoolStore.Courses.resetCurrentCourseId()
      store.CashierStore.getCashierData('balance-home', false, false)
    }
  }, [isFocused])

  const onRefresh = async () => {
    setRefreshing(true)
    await store.PokerSchoolStore.Home.fetchSchoolHomeScreen(screenId)
    await store.AppConfigStore.fetchAppConfig()
    await store.AppStaticConfigStore.fetchAppStaticConfig()
    setRefreshing(false)
  }

  const quizNavigationHandler = (quizId, quizList) => {
    trackPokerSchoolEvent(TRACK_EVENTS.QUIZ_CLICKED, store.AuthStore, { quiz_id: quizId, quiz_source: 'PokerSchoolHome' })
    store.PokerSchoolStore.Courses.updateActiveList(quizList, 'freeQuiz')
    const routeParams = { goBackRoute: 'PokerSchoolHome', quizId }
    if (userQuizzesResponses[quizId]?.status === SchoolQuizVideoFinalStatus.COMPLETED) {
      navigation.navigate('PokerSchoolScores', routeParams)
    } else {
      navigation.navigate('PokerSchoolQuestionnaire', routeParams)
    }
  }

  useEffect(() => {
    (async () => {
      store.AppStateStore.updateAppSessionCount()
      store.AppBannersStore.fetchAppBanners()
      store.AppStaticConfigStore.fetchAppStaticConfig()
      store.AuthStore.setAutoOpenTrueCallerModal(false)

      trackScreenView("Home")
      branchUnsubscribe.current = await initBranch(navigation, store)

      const iosNotification = await Storage.load('IOS_NOTIFICATION', false)

      if (Device.isAndroid) {
        NativeModules.CTNotification.readOnceAsync(data => {
          if (data?.data) {
            try {
              const item = JSON.parse(data.data)
              deeplinkNavigate(navigation, item, store)
            } catch (err) {
              Sentry.log(`CTNotification Error - ${JSON.stringify(err)}`)
            }
          }
        })
      }

      if (iosNotification) {
        deeplinkNavigate(navigation, iosNotification, store)
        Storage.remove('IOS_NOTIFICATION', false)
      }

      if (store.AppStateStore.showHowToPlayPokerModal) {
        navigation.navigate('HowToPlayPokerModal', 'AUTO_OPEN')
      }

    })()
    return () => {
      branchUnsubscribe.current && branchUnsubscribe.current()
    }
  }, [])

  // TODO: uncomment next lines for fetching the badge data
  // useEffect(() => {
  //   if (isFocused) {
  //     store.PokerSchoolStore.Badge.fetchHeaderBadge('badgeStatus')
  //   }
  // }, [isFocused])
  //
  // useEffect(() => {
  //   (async () => { store.PokerSchoolStore.Badge.fetchUserBadgeInfo() })()
  // }, [])

  const navigateTo = (data, sectionName = "") => {
    store.PokerTables.isVibrationSelected && AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Success)
    trackCustomEventFirebase(TRACK_EVENTS.HOME_SCREEN_ITEM_CLICKED, store.AuthStore,
      {
        bannerName: data.name || "",
        bannerText: data.buttonText || "",
        bannerType: sectionName
      }
    )
    deeplinkNavigate(navigation, data, store, sectionName)
  }

  const onPressHomeCourse = (course) => navigation.navigate('PokerSchoolIndividualCourse', { courseId: course.courseId })

  const onPressFreeLesson = (lessonId, lessonList) => {
    store.PokerSchoolStore.Courses.updateActiveList(lessonList)
    navigation.navigate('PokerSchoolVideoPlayer', { goBackRoute: 'PokerSchoolHome', id: lessonId })
  }

  const renderItem = useCallback(({ item }, section) => {
    const animatedButtonScale = new Animated.Value(1)

    const onPressIn = () => {
      AudioPlayer.playClickSound()
      Animated.timing(animatedButtonScale, {
        toValue: 0.95,
        useNativeDriver: true,
        duration: 150,
      }).start()
    }

    const onPressOut = () => {
      Animated.timing(animatedButtonScale, {
        toValue: 1,
        useNativeDriver: true,
        duration: 100,
      }).start()
    }

    const animatedScaleStyle = {
      transform: [{ scale: animatedButtonScale }]
    }

    let width = section.itemWidth
    let height = section.itemHeight
    let marginHorizontalMultiple = 2
    let marginBottomFinal = 16
    let marginRightFinal = section.marginRight
    if (!section.isHorizontal) {
      marginHorizontalMultiple = marginHorizontalMultiple + (section.itemsPerRow - 1)
      width = (Device.screenWidth - (screenMargin * marginHorizontalMultiple)) / section.itemsPerRow
      if (section.forceDimensionsOverride && width > section.itemWidth) width = section.itemWidth
      height = width * section.itemHeight / section.itemWidth
      marginBottomFinal = section.marginBottom
      marginRightFinal = screenMargin
    }

    return (
      <CustomTouchableOpacity
        activeOpacity={1}
        onPress={() => navigateTo(item, section.key)}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={[
          styles.SectionBanner,
          section.itemShadow && styles.SectionBannerShadow,
          { marginBottom: marginBottomFinal, marginRight: marginRightFinal }
        ]}
      >
        <Animated.View style={animatedScaleStyle}>
          <CustomImage
            resizeMode={'cover'}
            style={{ ...styles.SectionBannerImage, width, height } as ImageStyle}
            source={{ uri: item.imageUri }}
            // placeholder={isDark ? images['image_placeholder_dark'] : images['image_placeholder_light']}
          />
        </Animated.View>
        {section.showTitle && <Text style={[styles.ItemTitle, section.buttonTextStyle ? { ...section.buttonTextStyle } : { ...homeConfigTheme.buttonTextStyle }]}>{item.buttonText}</Text>}
      </CustomTouchableOpacity>
    )
  }, [isDark])

  const indicators = useRef({}).current
  const [wholeWidth, setWholeWidth] = useState({})
  const [visibleWidth, setVisibleWidth] = useState({})

  const renderScrollSection = (section) => {

    const { showCustomScrollbar } = section
    if (showCustomScrollbar && !indicators[section.key]) {
      indicators[section.key] = new Animated.Value(0)
    }

    if (section.isHorizontal) {

      return (
        <View style={styles.SectionBannerContainer}>
          <AnimatedFlatList
            keyExtractor={(item, index) => (`${String(section.key)}-${String(index)}`)}
            data={section.items}
            renderItem={(item) => renderItem(item, section)}
            contentContainerStyle={styles.SectionBannersScrollableView}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            onContentSizeChange={showCustomScrollbar && ((width) => { setWholeWidth({ ...wholeWidth, [section.key]: width }) })}
            onLayout={showCustomScrollbar && (({ nativeEvent: { layout: { width } } }) => setVisibleWidth({ ...visibleWidth, [section.key]: width }))}
            scrollEventThrottle={16}
            onScroll={showCustomScrollbar && Animated.event(
              [{ nativeEvent: { contentOffset: { x: indicators[section.key] } } }],
              { useNativeDriver: true }
            )}
          />
          { showCustomScrollbar && (
            <CustomScrollBar
              indicator={indicators[section.key]}
              visibleWidth={visibleWidth[section.key] || 0}
              wholeWidth={wholeWidth[section.key] || 1}
              containerWidth={50}
              indicatorWidth={15}
            />
          )}
        </View>
      )
    } else {
      const width = `${100 / (section.itemsPerRow || 1)}%`
      return (
        <View style={styles.SectionBannersScrollableVerticalView}>
          {
            section.items.map((item, index) => {
              return (
                <View style={{ width }} key={`${String(section.key)}-${String(index)}`}>
                  {renderItem({ item, index }, section)}
                </View>
              )
            })
          }
        </View>
      )
    }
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
              title={homeScreenLiveStreamHeader}
              tags={liveStream.tags}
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
        <HeaderSection title={homeScreenQuizzesHeader} navigationScreen={'PokerSchoolFreeQuizzes'} onViewAllPress={() => trackPokerSchoolEvent(TRACK_EVENTS.FREE_QUIZ_CLICKED, store.AuthStore, { source: 'QuizHome' })}/>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} contentContainerStyle={styles.ScrollView}>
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
  }, [homeScreenQuizzes, userQuizzesResponses])

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        Alert.alert("Hold on!", translate('pokerSchoolStatic.exitPokerbaaziSchool'), [
          {
            text: "Cancel",
            onPress: () => null,
            style: "cancel"
          },
          { text: "YES", onPress: () => BackHandler.exitApp() }
        ])
        return true
      }

      BackHandler.addEventListener('hardwareBackPress', onBackPress)

      return () =>
        BackHandler.removeEventListener('hardwareBackPress', onBackPress)
    }, [])
  )

  const CourseHome = useCallback(() => {
    return (
      <>
        <HeaderSection title={homeScreenCoursesHeader} navigationScreen={'PokerSchoolCourses'} onViewAllPress={() => trackPokerSchoolEvent(TRACK_EVENTS.COURSES_CLICKED, store.AuthStore, { source: 'CourseHome' })}/>
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.ScrollView}
        >
          {
            homeScreenCourses.map((course) =>
              <PokerSchoolHomeCourseCard title={course.name}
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
  }, [homeScreenCourses])

  const FreeLessonHome = useCallback(() => {
    return (
      <>
        <HeaderSection title={homeScreenFreeLessonsHeader} navigationScreen={'PokerSchoolFreeLessons'} onViewAllPress={() => trackPokerSchoolEvent(TRACK_EVENTS.FREE_LESSONS_CLICKED, store.AuthStore, { source: 'FreeLessonHome' })}/>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} contentContainerStyle={styles.ScrollView}>
          {homeScreenFreeLessons.map((lesson) =>
            <PokerSchoolHomeFreeLessons
              key={lesson.lessonId}
              thumbnailSource={lesson.thumbnail}
              title={lesson.title}
              duration={lesson.duration}
              gameType={lesson.gameType.toLowerCase() === 'holdem' ? translate(`pokerSchoolStatic.texasHoldem`) : lesson.gameType}
              audience={lesson.audience}
              lesson={() => onPressFreeLesson(lesson.id, homeScreenFreeLessons)}
            />,
          )}
        </ScrollView>
      </>
    )
  }, [homeScreenFreeLessons])

  const getReminderPopUpIcon = (status) => {
    switch (status) {
      case 'none':
        return <ReminderAlreadySet height={76} width={76} />
      case 'failure':
        return <ReminderError height={76} width={76} />
      case 'requested':
        return <ReminderError height={76} width={76} />
      case 'updated':
        return <ReminderError height={76} width={76} />
      case 'success':
        return <ReminderSuccess height={76} width={76} />
      default:
        return null
    }
  }

  const getReminderPopUpText = (status) => {
    switch (status?.result) {
      case 'none':
        return {
          header: translate(`pokerSchoolStatic.reminderAlreadySet`),
          message: translate(`pokerSchoolStatic.thisReminderHasAlreadyBeenSetFor`)
            .replace('__Time__',
              transformDateTime(status?.broadcastDate, '', DATE_FORMAT.hh_mm_A_DD_MMM_YY),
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
            transformDateTime(status?.broadcastDate, '', DATE_FORMAT.hh_mm_A_DD_MMM_YY),
          ),
        }
      case 'updated':
        return {
          header: translate(`pokerSchoolStatic.reminderNotSet`),
          message: translate(`pokerSchoolStatic.reminderCantBeSetDueToCalenderNotFound`),
        }
      case 'requested':
        return {
          header: translate(`pokerSchoolStatic.reminderNotSet`),
          message: translate(`pokerSchoolStatic.reminderCantBeSetDueToUnauthorisedCalender`),
        }
      default:
        return { header: '', message: '' }
    }
  }

  const renderSectionHeader = (section) => {
    const animatedButtonScale = new Animated.Value(1)

    const customHeaderMainTitleStyle = section.mainTitleStyle ? { ...section.mainTitleStyle, ...homeConfigTheme.mainTitleStyle } : homeConfigTheme.mainTitleStyle
    const headerMainTitleStyle = { ...styles.SectionMainTitle, ...customHeaderMainTitleStyle }

    const customHeaderSubTitleStyle = section.subTitleStyle ? { ...section.subTitleStyle, ...homeConfigTheme.subTitleStyle } : homeConfigTheme.subTitleStyle
    const headerSubTitleStyle = { ...styles.SectionSubTitle, ...customHeaderSubTitleStyle }

    const onPressIn = () => {
      AudioPlayer.playClickSound()
      Animated.timing(animatedButtonScale, {
        toValue: 0.95,
        useNativeDriver: true,
        duration: 150,
      }).start()
    }

    const onPressOut = () => {
      Animated.timing(animatedButtonScale, {
        toValue: 1,
        useNativeDriver: true,
        duration: 100,
      }).start()
    }

    const animatedScaleStyle = {
      transform: [{ scale: animatedButtonScale }]
    }

    return (
      <>
        <View style={styles.SectionHeader}>
          <View style={styles.SectionHeaderTextContainer}>
            {
              !(section.mainTitle === "") &&
              <Text style={headerMainTitleStyle}>
                {section.mainTitle}
              </Text>
            }
            {
              !(section.subTitle === "") &&
              <Text style={headerSubTitleStyle}>
                {section.subTitle}
              </Text>
            }
          </View>
          {section.sectionRedirection?.redirectionAvailable &&
            <CustomTouchableOpacity
              onPressIn={onPressIn}
              onPressOut={onPressOut}
              onPress={() => navigateTo(section.sectionRedirection.deeplinkParams)}
            >
              <Animated.View
                style={[
                  animatedScaleStyle,
                  styles.SectionHeaderRedirectionContainer,
                  section.sectionRedirection.redirectionContainerStyle
                    ? section.sectionRedirection.redirectionContainerStyle
                    : homeConfigTheme.redirectionContainerStyle
                ]}
              >
                {
                  !(section.sectionRedirection?.redirectionText === "") &&
                  <Text
                    style={[
                      styles.SectionRedirectionText,
                      section.sectionRedirection.redirectionTextStyle
                        ? section.sectionRedirection.redirectionTextStyle
                        : homeConfigTheme.redirectionTextStyle
                    ]}
                  >
                    {section.sectionRedirection?.redirectionText}
                  </Text>
                }
                <SectionRedirection
                  fill={homeConfigTheme.redirectionIconStyle.fill ? homeConfigTheme.redirectionIconStyle.fill : '#000'}
                  width={homeConfigTheme.redirectionIconStyle.width ? homeConfigTheme.redirectionIconStyle.width : 20}/>
              </Animated.View>
            </CustomTouchableOpacity>
          }
        </View>
      </>
    )
  }

  const renderSectionBody = (section) => {
    if (section.key) {
      if (section.itemsKey) {
        section.items = store.AppConfigStore[section.itemsKey]
      }
      return renderScrollSection(section)
    }
    return null
  }

  const renderSection = (section, index) => {
    if (section.key) {
      switch (section.key) {

        case "HOW_TO_PLAY_POKER_TILE":
          if (!Device.isFull || appSessionCount <= 3) {
            return (
              <View key={`section-${section.key}-${index}`}
                style={styles.SectionContainer}
                onTouchEnd={() => { AudioPlayer.playClickSound() }}>
                <HowToPlayTile />
              </View>
            )
          }
          return null

        case "UPDATE_USERNAME_HOME_TILE":
          if (isUsernameChangeAllowed && userNickname) {
            return (
              <View key={`section-${section.key}-${index}`} style={styles.SectionContainer} onTouchEnd={() => { AudioPlayer.playClickSound() }}>
                <UpdateUsernameTileView/>
              </View>
            )
          }
          return null

        case "livestream":
          return (
            <View key={`section-${section.key}-${index}`} style={styles.SectionContainer}>
              <LiveStream setShowModal={setModalStatus} />
            </View>
          )

        case SchoolItemType.QUIZ:
          return (
            <View key={`section-${section.key}-${index}`} style={styles.SectionContainer}>
              <QuizHome />
            </View>
          )

        case 'courses':
          return (
            <View key={`section-${section.key}-${index}`} style={styles.SectionContainer}>
              <CourseHome />
            </View>
          )

        case 'freelesson':
          return (
            <View key={`section-${section.key}-${index}`} style={styles.SectionContainer}>
              <FreeLessonHome />
            </View>
          )

        default:
          if (section.itemsKey && store.AppConfigStore[section.itemsKey]) {
            return (
              <View key={`section-${section.key}-${index}`} style={styles.SectionContainer}>
                {renderSectionHeader(section)}
                {renderSectionBody(section)}
              </View>
            )
          }
      }
    }
    return null
  }

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton showBalance addChipsButtonStyle={styles.AddCashButtonFree} amountTextStyle={null} />
    </View>
  )

  const renderHomeScreen = () => (
    <ScrollView
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={styles.SectionParentContainer}>
        {homeConfig.sections.map(renderSection)}
      </View>
    </ScrollView>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        centerComponent={<></>}
        avatarImage={avatarImage}
        containerStyle={styles.HeaderContainer}
        leftContainerStyle={styles.LeftContainerLarge}
        barStyle={'dark-content'}
      />
      {
        isLoading
          ? <LoadProgress visible={true} />
          : renderHomeScreen()
      }
      <SwipeModal
        isVisible={[DialogStatus.NONE, DialogStatus.SUCCESS, DialogStatus.FAILURE, DialogStatus.UPDATED, DialogStatus.REQUESTED].includes(modalStatus?.result)}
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
                <CustomTouchableOpacity onPress={() => setModalStatus(null)}
                  style={styles.ButtonContainer}>
                  <Text style={styles.ButtonText}>{translate(`pokerSchoolStatic.okay`)}</Text>
                </CustomTouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </SwipeModal>
    </View>
  )
})
