import React, { useCallback, useEffect, useState } from 'react'
import { View, Text, Image } from 'react-native'
import YoutubePlayer from 'react-native-youtube-iframe'
import { useNavigation } from '@react-navigation/core'

import { colors, Icon } from '@theme'
import { Device, isEmpty } from '@utils'
import { Button, CardView, LottieView } from '@components'

import { styles } from './question.styles'
import CorrectAnswer from './assets/correct-answer.json'
import InCorrectAnswer from './assets/incorrect-answer.json'
import { StatusType } from '../../models/school-home-store/school-home-store'

interface QuestionProps {
  currentQuestion: any
  questionNumber: number
  totalQuestions: number
  nextQuestion: () => void
  prevQuestion: () => void
  saveQuestionResponse: (answers) => void
  isMultiSelect: boolean
  userRecordedAnswers: any
  isShowSolution: boolean
  quizStatus: string
}

enum borderValues {
  dashed = 'dashed',
  solid = 'solid'
}

export const Question: React.FunctionComponent<QuestionProps> = props => {

  const navigation = useNavigation()
  const { currentQuestion, isMultiSelect, questionNumber, totalQuestions, nextQuestion, prevQuestion, saveQuestionResponse, userRecordedAnswers, isShowSolution, quizStatus } = props
  const [userAnswers, setUserAnswers] = useState({})
  const [correctOptions, setCorrectOptions] = useState(null)
  const [isPlayLottie, setIsPlayLottie] = useState(false)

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
        [currentQuestion.questionId]: userAnswers
      })
      return
    }

    setUserAnswers({})
    setCorrectOptions(null)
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
        <Text style={styles.TagText}>{userAnswers[optionId] ? 'Your Answer' : validateOptions(optionId) ? 'Right Answer' : ''}</Text>
      </View> : null
  }

  const removeLottieHandler = () => {
    setIsPlayLottie(false)
  }

  const getOptionLabel = (option) => {
    return !isEmpty(correctOptions) && isPlayLottie && (userAnswers[option.optionId] || validateOptions(option.optionId))
      ? <LottieView onAnimationFinish={removeLottieHandler}
        style={styles.LottieView}
        source={validateOptions(option.optionId) ? CorrectAnswer : InCorrectAnswer}
        autoPlay={true}
        loop={false} /> : <Text style={[styles.OptionNumberText, getOptionsNumberTheme(option.optionId)[0]]}>{option.optionLabel}</Text>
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
      <Text style={styles.OptionsText}>{option.optionValue}</Text>
    </CardView>)
  }

  return (
    <View style={styles.Container}>
      <View style={styles.ContentContainer}>
        <View style={styles.QuestionHeader}>
          <View style={styles.QuestionNumberContainer}>
            <Text style={styles.QuestionNumberText}>Question {questionNumber}/</Text>
            <Text style={styles.TotalQuestionsText}>{totalQuestions}</Text>
          </View>
          {isEmpty(correctOptions) ? <Icon name={'header-cross'}
            size={18}
            color={colors.palette.grey65}
            onPress={() => navigation.goBack()} /> : null}
        </View>
        <View style={styles.QuestionTextContainer}>
          <Text style={styles.QuestionText}>{currentQuestion.question}</Text>
        </View>
        <View style={styles.ImageContainer}>
          {currentQuestion.image ? <Image style={styles.Image} source={{ uri: currentQuestion.image }} />
            : currentQuestion.video ? <YoutubePlayer
              height={Device.verticalScale(130)}
              play={false}
              videoId={currentQuestion.video}
              volume={10}
              initialPlayerParams={{ loop: false }}
            /> : null }
        </View>
        <View style={styles.OptionsContainer}>
          {/* Options */}
          {renderOptions(currentQuestion.options)}
        </View>
        {(isShowSolution && currentQuestion.solution) ? (<View style={styles.SolutionContainer}>
          <Text style={styles.SolutionHeading}>Solution</Text>
          <Text style={styles.SolutionText}>{currentQuestion.solution}</Text>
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
            disabled={currentQuestion.isMandatory && isEmpty(userAnswers)}
            disabledStyle={styles.ButtonDisabled}
          />
        </View>
      </View>
    </View>
  )
}
