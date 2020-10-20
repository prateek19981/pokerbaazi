import * as React from 'react'
import { createRef, useCallback, useEffect, useRef, useState } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { SwipeModalReanimated, SwipeModal, IconAvatar } from '@components'
import { Keyboard, StyleSheet, Text, TextInput, TextStyle, View, ViewStyle, FlatList } from 'react-native'
import { Device } from '@utils'
import { colors, fonts, Icon } from '@theme'
import { Button } from 'react-native-elements'
import { Entypo } from '@expo/vector-icons'
import ActionSheet from './action-sheet'
import Modal from 'react-native-modal'
import SendButton from './assets/send-button.svg'
import Animated, { Easing, timing } from 'react-native-reanimated'

declare const module

const actionItems = [
  {
    id: 1,
    label: 'Thanks Bro',
    onPress: () => {
    }
  },
  {
    id: 2,
    label: 'I won. Wow!',
    onPress: () => {
    }
  },
  {
    id: 3,
    label: 'I wanna go all-in',
    onPress: () => {
    }
  },
  {
    id: 4,
    label: 'Such a big fish',
    onPress: () => {
    }
  },
  {
    id: 5,
    label: 'Lucky you',
    onPress: () => {
    }
  },
  {
    id: 6,
    label: 'Impossible Call !',
    onPress: () => {
    }
  }
]

const optionItems = [
  {
    id: 1,
    label: 'Mute spectator chat',
    onPress: () => {
    }
  },
  {
    id: 2,
    label: 'Hide chat bubbles',
    onPress: () => {
    }
  },
  {
    id: 3,
    label: 'Mute all chat',
    onPress: () => {
    }
  }

]

const translateY = new Animated.Value(0)

const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    backgroundColor: colors.palette.blue112
  } as ViewStyle,

  BottomView: {
    width: '100%',
    height: 90,
    paddingTop: 18,
    paddingLeft: Device.horizontalScale(55),
    backgroundColor: colors.palette.black1C,
    position: 'absolute',
    bottom: 0,
  } as ViewStyle,

  ChatActionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  ChatActionIcon: {
    marginLeft: Device.horizontalScale(15)
  } as ViewStyle,

  ModalContainer: {
    margin: 0,
    marginBottom: 80,
    justifyContent: 'flex-end'
  } as ViewStyle,

  InputContainer: {
    flexDirection: 'row',
    width: Device.horizontalScale(229),
    height: 40,
    borderRadius: 100,
    backgroundColor: colors.palette.grey2B,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 9,
  } as ViewStyle,

  InputStyle: {
    paddingHorizontal: 10,
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle,

  balloon: {
    width: 250,
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 15,
    borderBottomRightRadius: 15,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  avatarStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 30,
    height: 30,
    marginTop: 20,
    borderRadius: 20,
  },
  arrowContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1
    // backgroundColor: 'red'
  },
  arrowLeftContainer: {
    justifyContent: 'center',
    alignItems: 'flex-start',
    // backgroundColor: 'green'
  },

  arrowLeft: {
    left: -20,
  }
})

storiesOf('Poker Story', module).add('Chat', () => {
  const [actionSheet, setActionSheet] = useState(false)
  const [optionSheet, setOptionSheet] = useState(false)

  const closeActionSheet = () => setActionSheet(false)
  useEffect(() => {
    Keyboard.addListener('keyboardWillShow', (event) => {
      timing(translateY, {
        toValue: -1 * event.endCoordinates.height,
        duration: event.duration,
        easing: Easing.inOut(Easing.ease),
      }).start()
    })
    Keyboard.addListener('keyboardWillHide', (event) => {
      timing(translateY, {
        toValue: 0,
        duration: event.duration,
        easing: Easing.inOut(Easing.ease),
      }).start()
    })
    return () => {
      Keyboard.removeListener('keyboardWillShow', () => {})
      Keyboard.removeListener('keyboardWillHide', () => {})
    }
  })
  const closeOptionSheet = () => setOptionSheet(false)

  const DATA = [
    {
      id: "1",
      title: "First Item",
      message: "Hello there"
    },
    {
      id: "0",
      title: "Second Item",
      message: "Hello there again with the second message"

    },
    {
      id: "3",
      title: "Second Item",
      message: "Hello there again with the third message"

    }

  ]

  const renderItem = ({ item }) => {

    return (

      <View style={{ flexDirection: 'row', margin: 20 }}>

        <IconAvatar icon={'avatar-1'} style={styles.avatarStyle}/>

        <View style={[styles.balloon, { backgroundColor: colors.palette.gray39 }]}>
          <Text style={{ color: colors.palette.white20 }}>Queens Boulevard</Text>
          <Text style={{ paddingTop: 5, color: colors.palette.white }}>{item.message}</Text>
          <View
            style={[
              styles.arrowContainer,
              styles.arrowLeftContainer,
            ]}
          >
            <View style={styles.arrowLeft} />
          </View>
        </View>
      </View>
    )
  }
  // @ts-ignore
  // @ts-ignore
  return (
    <View style = { styles.MainContainer }>
      <FlatList
        data={DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
      <Animated.View style={[styles.BottomView, { transform: [{ translateY }] }]} >
        <View style={styles.ChatActionContainer}>
          <View style={styles.InputContainer}>
            <TextInput
              placeholderTextColor={colors.palette.greyCC}
              style={styles.InputStyle}
              autoCorrect={false}
              placeholder="Type your message"
            />
            <SendButton height={28} width={28}/>
          </View>
          <Icon onPress={() => setActionSheet(true)} style={styles.ChatActionIcon} name="table-chat" key= "table-chat" size={Device.horizontalScale(24)} color={colors.palette.grey} />
          <Entypo onPress={() => setOptionSheet(true)} style={styles.ChatActionIcon} name="dots-three-horizontal" size={Device.horizontalScale(24)} color={colors.palette.grey} />
        </View>
      </Animated.View>
      <Modal
        isVisible={actionSheet}
        style={styles.ModalContainer}
      >
        <ActionSheet
          actionItems={actionItems}
          isOptions = {false}
          onCancel={closeActionSheet}
        />
      </Modal>
      <Modal
        isVisible={optionSheet}
        style={styles.ModalContainer}
      >
        <ActionSheet
          actionItems={optionItems}
          isOptions = {true}
          onCancel={closeOptionSheet}
        />
      </Modal>
    </View>
  )
})
