import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { images, isEmpty } from '@utils'
import { colors } from '@theme'
import { StatusType } from '@constants'
import { translate } from '@translate'

import { Button } from '../rn-elements'
import { CardView } from '../card-view'
import { CustomLottieView } from '../custom-lottie-view'
import { CustomYoutubeIframe } from '../custom-youtube-iframe'
import { CustomImage, CustomText } from '../custom-native-components'
import { Icon } from '../icon'

import CorrectAnswer from './assets/correct-answer.json'
import InCorrectAnswer from './assets/incorrect-answer.json'
import { GenericErrorLottie } from '../generic-error-lottie'

import { PokerSchoolQuestionProps } from './poker-school-question.props'
import { styles } from './poker-school-question.styles'

enum borderValues {
  dashed = 'dashed',
  solid = 'solid'
}

export const PokerSchoolQuestion: React.FunctionComponent<PokerSchoolQuestionProps> = React.memo((props) => {

  const navigation = useNavigation()

  const [userAnswers, setUserAnswers] = useState({})
  const [correctOptions, setCorrectOptions] = useState(null)
  const [isPlayLottie, setIsPlayLottie] = useState(false)
  const [onVideoError, setOnVideoError] = useState(false)

  const {
    currentQuestion,
    isMultiSelect,
    questionNumber,
    totalQuestions,
    nextQuestion,
    prevQuestion,
    saveQuestionResponse,
    userRecordedAnswers,
    isShowSolution,
    quizStatus,
    goBackRoute,
    quizSubmitting,
  } = props

  useEffect(() => {
    if (currentQuestion.questionId in userRecordedAnswers) {
      setUserAnswers(userRecordedAnswers[currentQuestion.questionId])
      setCorrectOptions(currentQuestion.correctOptions)
    }
  }, [userRecordedAnswers, currentQuestion])

  const prevButtonHandler = () => {
    prevQuestion()
  }

  const submitHandler = (submitType) => {
    if (submitType === 'SUBMIT' || submitType === 'SKIP') {
      setIsPlayLottie(true)
      setCorrectOptions(currentQuestion.correctOptions)
      saveQuestionResponse({
        [currentQuestion.questionId]: userAnswers,
      })
      return
    }

    if (submitType !== 'SUBMIT QUIZ') {
      setUserAnswers({})
      setCorrectOptions(null)
    }
    nextQuestion()
  }

  const optionHandler = (id) => {
    if (isMultiSelect) {
      if (userAnswers[id]) {
        const removeKey = { ...userAnswers }
        delete removeKey[id]
        setUserAnswers(removeKey)
      } else {
        setUserAnswers({ ...userAnswers, [id]: true })
      }
    } else {
      setUserAnswers({ [id]: true })
    }
  }

  const validateOptions = (optionId) => {
    return correctOptions[optionId]
  }

  const validateAnswers = (optionId) => {
    return userAnswers[optionId]
  }

  const getOptionsTheme = (optionId) => {
    let optionsTheme
    if (isEmpty(correctOptions)) {
      optionsTheme = {
        borderColor: userAnswers[optionId] ? colors.palette.blueA2 : colors.palette.blue45,
        backgroundColor: userAnswers[optionId] ? colors.palette.blueEF : colors.palette.white,
        borderStyle: borderValues.solid,
      }
    } else {
      optionsTheme = {
        borderStyle: validateOptions(optionId) && !validateAnswers(optionId) ? borderValues.dashed : borderValues.solid,
        borderColor: validateOptions(optionId) ? colors.palette.green6F : validateAnswers(optionId) ? colors.palette.redEB5 : colors.palette.blue45,
        backgroundColor: validateOptions(optionId) ? colors.palette.greenEC : validateAnswers(optionId) ? colors.palette.redFC : colors.palette.white,
      }
    }
    return optionsTheme
  }

  const getOptionsNumberTheme = (optionId) => {
    let optionsNumberTheme
    if (isEmpty(correctOptions)) {
      optionsNumberTheme = [
        { color: userAnswers[optionId] ? colors.palette.greyFE : colors.palette.grey65 },
        { backgroundColor: userAnswers[optionId] ? colors.palette.blueA2 : colors.palette.blue4506 },
      ]
    } else {
      optionsNumberTheme = [
        { color: validateOptions(optionId) || validateAnswers(optionId) ? colors.palette.white : colors.palette.blue45 },
        { backgroundColor: validateOptions(optionId) ? colors.palette.green6F : validateAnswers(optionId) ? colors.palette.redEB5 : colors.palette.blue4506 },
      ]
    }
    return optionsNumberTheme
  }

  const getButtonTitle = () => {
    let buttonTitle: string
    if (quizStatus === StatusType.COMPLETED) {
      buttonTitle = 'NEXT'
    } else if (!isEmpty(correctOptions)) {
      (totalQuestions === questionNumber) ? buttonTitle = 'SUBMIT QUIZ' : buttonTitle = 'NEXT'
    } else if (currentQuestion.isMandatory || (!isEmpty(userAnswers))) {
      buttonTitle = 'SUBMIT'
    } else {
      buttonTitle = 'SKIP'
    }
    return buttonTitle
  }

  const getButtonTheme = () => {
    let buttonTheme: Array<any>
    if (!isEmpty(correctOptions)) {
      buttonTheme = [
        { backgroundColor: colors.palette.green6F },
        { borderColor: colors.palette.green6F },
      ]
    } else if (currentQuestion.isMandatory || (!isEmpty(userAnswers))) {
      buttonTheme = [
        { backgroundColor: colors.palette.blue04 },
        { borderColor: colors.palette.blue04 },
      ]
    } else {
      buttonTheme = [
        { backgroundColor: colors.palette.white },
        { borderColor: colors.palette.blue04 },
      ]
    }
    return buttonTheme
  }

  const getTagsComponent = (optionId) => {
    return !isEmpty(correctOptions) && (userAnswers[optionId] || validateOptions(optionId))
      ? <View style={[styles.TagContainer, { backgroundColor: validateOptions(optionId) ? colors.palette.green6F : validateAnswers(optionId) ? colors.palette.redEB5 : colors.palette.blue4506 }]}>
        <CustomText style={styles.TagText}>{userAnswers[optionId] ? 'Your Answer' : validateOptions(optionId) ? 'Right Answer' : ''}</CustomText>
      </View> : null
  }

  const removeLottieHandler = () => {
    setIsPlayLottie(false)
  }

  const getOptionLabel = (option) => {
    return !isEmpty(correctOptions) && isPlayLottie && (userAnswers[option.optionId] || validateOptions(option.optionId))
      ? <CustomLottieView onAnimationFinish={removeLottieHandler}
        style={styles.CustomLottieView}
        source={validateOptions(option.optionId) ? CorrectAnswer : InCorrectAnswer}
        autoPlay={true}
        loop={false} />
      : <CustomText style={[styles.OptionNumberText, getOptionsNumberTheme(option.optionId)[0]]}>{option.optionLabel}</CustomText>
  }

  const renderOptions = (options: Array<{
    optionId: number,
    optionValue: string,
    optionLabel: string
  }>) => {
    return options.map((option) => <CardView
      key={option.optionId}
      style={[styles.Option, getOptionsTheme(option.optionId)]}
      isTouchable={true}
      onPress={optionHandler.bind(null, option.optionId)}
      disabled={!isEmpty(correctOptions)}
    >
      {getTagsComponent(option.optionId)}
      <View style={[styles.OptionNumber, getOptionsNumberTheme(option.optionId)[1]]}>
        {getOptionLabel(option)}
      </View>
      <View style={styles.OptionsTextContainer}>
        <CustomText style={styles.OptionsText}>
          {option.optionValue}
      </CustomText>
      </View>
    </CardView>)
  }

  const onErrorCustom = () => {
    setOnVideoError(true)
  }

  const onVideoReload = () => {
    setOnVideoError(false)
  }

  const onVideoErrorComponent = () => (
    <GenericErrorLottie
      detail={translate(`pokerSchoolEmptyMessage.noVideoAvailable`)}
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={false}
      actionText={'Reload'}
      onPress={onVideoReload}
    />
  )

  return (
    <View style={styles.Container}>
      <View style={styles.QuestionHeader}>
        <View style={styles.QuestionNumberContainer}>
          <CustomText style={styles.QuestionNumberText}>Question {questionNumber}/</CustomText>
          <CustomText style={styles.TotalQuestionsText}>{totalQuestions}</CustomText>
        </View>
        {!userRecordedAnswers[currentQuestion.questionId] || isShowSolution ? <Icon name={'header-cross'}
          size={18}
          color={colors.palette.grey65}
          onPress={() => navigation.navigate(goBackRoute)} /> : null}
      </View>
      <View style={styles.QuestionTextContainer}>
        <CustomText style={styles.QuestionText}>{currentQuestion.question}</CustomText>
      </View>
      <View style={currentQuestion.image ? styles.ImageContainer : styles.VideoContainer}>
        {currentQuestion.image
          ? <CustomImage style={styles.Image} source={{ uri: currentQuestion.image }} contentFit={'contain'} />
          : currentQuestion.videoId ? <>{onVideoError ? <View style={styles.VideoErrorMessage}>{onVideoErrorComponent()}</View> : <CustomYoutubeIframe
            videoId={currentQuestion.videoId}
            onErrorCustom={onErrorCustom}
          />}</> : null}
      </View>
      <View style={styles.OptionsContainer}>
        {renderOptions(currentQuestion.options)}
      </View>
      {(isShowSolution && currentQuestion.solution) ? (<View style={styles.SolutionContainer}>
        <CustomText style={styles.SolutionHeading}>Solution</CustomText>
        <CustomText style={styles.SolutionText}>{currentQuestion.solution}</CustomText>
      </View>) : null}
      <View style={styles.BottomButtons}>
        <Button
          type='solid'
          icon={<Icon name={'poker-school-arrow-icon'} size={22} color={colors.palette.grey65} />}
          containerStyle={styles.BackButtonContainer}
          buttonStyle={styles.BackButton}
          onPress={prevButtonHandler}
        />
        <Button
          title={getButtonTitle()}
          type='solid'
          containerStyle={styles.ButtonContainer}
          buttonStyle={[styles.Button, getButtonTheme()]}
          titleStyle={[styles.ButtonText, { color: isEmpty(userAnswers) && isEmpty(correctOptions) ? colors.palette.blue04 : colors.palette.white }]}
          onPress={submitHandler.bind(null, getButtonTitle())}
          disabled={(currentQuestion.isMandatory && isEmpty(userAnswers)) || quizSubmitting}
          disabledStyle={styles.ButtonDisabled}
        />
      </View>
    </View>
  )
})
