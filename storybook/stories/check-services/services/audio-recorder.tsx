import React, { useRef, useState } from 'react'
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native'
import { Box } from '../components/box'
import { Button, SwipeModal } from '@components'
import { colors, fonts } from '@theme'
import { AudioRecorderPlayer } from '../../../../app/utils/audio-recorder'
import * as RNFS from 'react-native-fs'

const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white,
    padding: 20,
    alignItems: 'center'
  },
  Column: {
    flexDirection: 'row',
  },

  Button: {
    marginVertical: 3,
    paddingTop: 5,
    paddingBottom: 5,
    paddingLeft: 5,
    paddingRight: 5,
  },
  ButtonContainer: {
    flex: 1,
    marginHorizontal: 4,
    marginVertical: 2
  },
  TableButtonTitle: {
    fontSize: 12,
  },
  ProgressContainer: {
    height: 5,
    backgroundColor: colors.palette.gray,
    width: '100%',
    borderRadius: 5,
    marginVertical: 20,
    overflow: 'hidden'
  },
  Progress: {
    height: 5,
    backgroundColor: colors.palette.blue,
    borderRadius: 5,
  },
  Header: {
    marginVertical: 40,
    fontSize: 20,
    fontFamily: fonts.semibold
  },
  RecordedDuration: {
    marginBottom: 20,
    textAlign: 'center',
    fontSize: 16,
    fontFamily: fonts.medium
  }
})

interface AudioRecorderPlayer {}
export const AudioRecorderService: React.FunctionComponent<AudioRecorderPlayer> = () => {
  const [visible, setVisible] = useState(false)

  const [filePath, setFilePath] = useState('')

  const [isRecording, setRecording] = useState(false)
  const [isPlaying, setPlaying] = useState(false)

  const [playProgress, setPlayProgress] = useState(0)
  const [recordDuration, setRecordDuration] = useState(0)

  const recordingStarted = useRef(false)
  const playingStarted = useRef(false)

  const hide = () => setVisible(false)

  const stopRecording = async() => {
    const filePath = await AudioRecorderPlayer.stopRecorder()
    recordingStarted.current = false
    setFilePath(filePath)
    setRecording(false)

    const base64String = await RNFS.readFile(filePath, 'base64')
    console.log(filePath, base64String.length)
  }

  const stopPlaying = async() => {
    await AudioRecorderPlayer.stopPlayer()
    playingStarted.current = false
    setPlaying(false)
    setPlayProgress(0)
  }

  const onRecordProgress = async (duration) => {
    setRecordDuration(duration)
    if (duration >= 10000) {
      await stopRecording()
    }
  }

  const onPlayProgress = async (data) => {
    const { progress, totalDuration } = data
    setPlayProgress(100 * progress / totalDuration)
    if (progress === totalDuration) {
      await stopPlaying()
    }
  }

  const toggleRecording = async(record = true) => {
    if (recordingStarted.current) {
      if (record) {
        await AudioRecorderPlayer.resumeRecorder()
      } else {
        await AudioRecorderPlayer.pauseRecorder()
      }
    } else if (record) {
      recordingStarted.current = true
      await AudioRecorderPlayer.startRecorder(onRecordProgress)
    }

    setRecording(record)
  }

  const togglePlaying = async(play = true) => {
    if (playingStarted.current) {
      if (play) {
        await AudioRecorderPlayer.resumePlayer()
      } else {
        await AudioRecorderPlayer.pausePlayer()
      }
    } else if (play) {
      playingStarted.current = true
      await AudioRecorderPlayer.startPlayer(filePath, onPlayProgress)
    }

    setPlaying(play)
  }

  return (
    <>
      <Box
        title={'AudioRecorderPlayer'}
        headerRight={
          <TouchableOpacity onPress={() => setVisible(true)}>
            <Text>Open</Text>
          </TouchableOpacity>
        }
      />
      <SwipeModal
        isVisible={visible}
        animationOffset={-500}
        onBackdropPress={hide}
        onModalHide={hide}
        showHeader={false}
        containerStyle={{ justifyContent: 'flex-end' }}
      >
        <View style={styles.Container}>
          <Text style={styles.Header}>Audio Recorder</Text>
          <Text style={styles.RecordedDuration}>Recorded Duration {'\n'} {Math.round(recordDuration) / 1000} secs</Text>
          <View style={styles.Column}>
            <Button
              title={isRecording ? 'Pause Recording' : 'Start Recording'}
              titleStyle={styles.TableButtonTitle}
              onPress={() => toggleRecording(!isRecording)}
              buttonStyle={styles.Button}
              containerStyle={styles.ButtonContainer}
            />
            <Button
              title={'Stop Recording'}
              titleStyle={styles.TableButtonTitle}
              onPress={() => stopRecording()}
              buttonStyle={styles.Button}
              containerStyle={styles.ButtonContainer}
            />
          </View>

          <Text style={styles.Header}>Audio Player</Text>
          <View style={styles.ProgressContainer}><View style={[styles.Progress, { width: `${playProgress}%` }]}/></View>
          <View style={styles.Column}>
            <Button
              title={isPlaying ? 'Pause Playing' : 'Start Playing'}
              titleStyle={styles.TableButtonTitle}
              onPress={() => togglePlaying(!isPlaying)}
              buttonStyle={styles.Button}
              containerStyle={styles.ButtonContainer}
            />
            <Button
              title={'Stop Playing'}
              titleStyle={styles.TableButtonTitle}
              onPress={() => stopPlaying()}
              buttonStyle={styles.Button}
              containerStyle={styles.ButtonContainer}
            />
          </View>
        </View>
      </SwipeModal>
    </>
  )
}
