import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import {
  TouchableOpacity,
  View,
  Text,
  ScrollView,
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import {
  CustomImage,
  CustomSafeAreaView, ScreenHeader,
  SwipeModal,
} from '@components'
import { Device } from '@utils'
import { colors, Icon } from '@theme'
import YoutubePlayer from 'react-native-youtube-iframe'
import { Quiz } from '../../../../components'
import { styles } from './school-lesson-player.style'
import { PromotionalCard } from '../../../../components/promotional-card/promotional-card'

export interface SchoolLessonPlayerProps {
  route: {
    params: {
      title: string,
      description: string,
      videoURL: string,
    }
  }
}

const screenId = 'SchoolChapter'

const IMAGE_MAX_WIDTH = 500
export const SchoolLessonPlayer: FunctionComponent<SchoolLessonPlayerProps> = observer(({ route }) => {
  const navigation = useNavigation()
  const title = route.params.title
  const description = route.params.description
  const videoURL = route.params.videoURL
  const [showMoreButton, setShowMoreButton] = useState(false)
  const infoRef = useRef(null)
  const [textShown, setTextShown] = useState(false) // To show ur remaining Text
  const [numLines, setNumLines] = useState(undefined)
  const toggleTextShown = () => {
    setTextShown(!textShown)
  }
  const [isVisible, setVisible] = useState(false)
  const [playing, setPlaying] = useState(false)

  const onStateChange = useCallback((state) => {
    if (state === 'ended') {
      setPlaying(false)
      navigation.navigate('SchoolCourses') // Thanks screen
    }
  }, [])

  const togglePlaying = useCallback(() => {
    setPlaying((prev) => !prev)
  }, [])

  useEffect(() => {
    setNumLines(textShown ? undefined : 3)
  }, [textShown])

  useEffect(() => {
    setNumLines(textShown ? undefined : 3)
  }, [textShown])
  const onConfirm = () => {
    setVisible(true)
    // action()
    // removeDialogFromStore()
  }
  const onTextLayout = useCallback(
    (e) => {
      if (e.nativeEvent.lines.length > 3 && !textShown) {
        setShowMoreButton(true)
        setNumLines(3)
      }
    },
    [textShown],
  )

  const modalContainerRef = useRef<View>(null)

  const text = 'Ut pretium magna quam, vitae sagittis neque sagittis vitae. Vestibulum consequat nulla justo, ac mollis est mollis id. Nullam leo massa, efficitur sed faucibus nec Ut pretium magna quam, vitae sagittis neque sagittis vitae. \n' +
    '\n' +
    'Vestibulum consequat nulla justo, ac mollis est mollis id. Nullam leo massa, efficitur sed faucibus nec. Ut pretium magna quam, vitae sagittis neque sagittis vitae. Vestibulum consequat nulla justo, ac mollis est mollis id. Nullam leo massa, efficitur sed faucibus nec'

  const filter = [
    { name: 'all', title: 'ALL' },
    { name: 'hello', title: 'ALL12a2s2as12a1sa1' },
    { name: 'world', title: 'ALL2dasdadasdadasdadas' },
    { name: 'world122', title: 'ALL2dasdadasdadasdadas' },
  ]
  const onModalHide = () => {
    setVisible(false)
  }
  const openInfoModal = () => {
    setVisible(true)
  }
  const promotionalData = [
    {
      id: 1,
      promotionalTitle: 'Play Cash Games',
      promotionalSubTitle: 'Instant money withdrawal',
      buttonBackgroundColor: colors.palette.grey41,
      backgroundImage3x: './assets/cash-games.png',
    },
    {
      id: 2,
      promotionalTitle: 'Play Freerolls',
      promotionalSubTitle: 'Instant money withdrawal',
      buttonBackgroundColor: colors.palette.brownB1,
      backgroundImage3x: './assets/cash-games.png',
    },
    {
      id: 3,
      promotionalTitle: 'Play Featured Tournament',
      promotionalSubTitle: 'Instant money withdrawal',
      buttonBackgroundColor: colors.palette.brownAD7,
      backgroundImage3x: './assets/cash-games.png',
    },
  ]
  return (
    <CustomSafeAreaView style={styles.MainContainer} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={'Video'}
        backgroundColor={colors.palette.white} />
      <View style={styles.FX}>
        <View style={{ backgroundColor: colors.palette.black00 }}>
          <YoutubePlayer
            height={Device.horizontalScale(211)}
            play={playing}
            videoId={videoURL}
            volume={10}
            onChangeState={onStateChange}
          />
        </View>

        <ScrollView style={styles.Scroll}>
          <Text numberOfLines={3}
            // lineBreakMode={'tail'}
            style={styles.Title}>{title}</Text>
          <Text style={styles.DescriptionHeading}>DESCRIPTION</Text>
          <Text onTextLayout={onTextLayout}
            numberOfLines={numLines}
            style={styles.Description}
            ellipsizeMode='tail'>
            {description}
          </Text>

          {showMoreButton ? (
            <Text onPress={toggleTextShown} style={styles.ReadMore}>
              {textShown ? 'Read Less' : 'Read More'}
            </Text>
          ) : null}

          <Text style={styles.PostVideoHeader}>
            Post Video Quiz
          </Text>
          <Quiz title={'Quiz Title Nullam leo massa, Nullam Title Nullam leo ...'}
            question={'8'}
            time={9}
            quizStatus={'Start now'} />
          {/* {promotionalData.length ? <View style={{ */}
          {/*  marginTop: 24, */}
          {/* }}> */}
          {/*  <PromotionalCard data={promotionalData} /> */}
          {/* </View> : null} */}

        </ScrollView>

      </View>

      <TouchableOpacity style={styles.StickyBottom} activeOpacity={0.6} onPress={openInfoModal}>
        <CustomImage source={require('../../../school-home/assets/placeholder.png')}
          style={{ height: 70, width: 70 }} />
        <View style={{ paddingHorizontal: 18 }}>
          <Text numberOfLines={2} style={{ fontSize: 10, lineHeight: 12 }}>
            Next: Video Name Ut pretium magna ma quam, vi...
          </Text>
          <Text>
            Title2
          </Text>
        </View>
        <View>

        </View>
        <Icon name={'table-arrow-down'} style={{ marginRight: 20 }} />
      </TouchableOpacity>
      <SwipeModal
        // ref={infoRef}
        isVisible={isVisible}
        onBackdropPress={onModalHide}
        slideDirection={'bottom'}
        onModalHide={onModalHide}
        animationOffset={-500}
        showHeader={true}
        modalStyle={{ bottom: 0 }}
        backdropColor={colors.palette.transparent}
        containerStyle={{ justifyContent: 'flex-end', bottom: 0 }}
        contentContainerStyle={styles.PlaylistModal}
      >
        <View style={{ backgroundColor: colors.palette.grey9E }} />
      </SwipeModal>
    </CustomSafeAreaView>

  )
})
