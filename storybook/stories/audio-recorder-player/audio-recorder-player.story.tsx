import React, { useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'
import * as RNFS from 'react-native-fs'
import { Buffer } from 'buffer'

import { Device, AudioRecorderPlayer } from '@utils'
import { Button, CustomText } from '@components'

import { styles } from './audio-recorder-player.styles'

const formatString = (str: string, length = 12) => {
  return str.padEnd(length, '-')
}

enum ENCODINGS {
  'ascii',
  'utf8',
  'utf16le',
  'ucs2',
  'latin1',
  'binary',
  'hex',
  LENGTH
}

const downloadPath = Device.isIOS ? `file:///${RNFS.CachesDirectoryPath}/converted.m4a` : `${RNFS.CachesDirectoryPath}/converted.mp3`

export const AudioRecorderPlayerStory = () => {

  const [base64Content, setBase64Content] = useState('')

  const [compressedContent, setCompressedContent] = useState(new Array(ENCODINGS.LENGTH).fill(''))
  const [decompressedContent, setDecompressedContent] = useState(new Array(ENCODINGS.LENGTH).fill(''))

  const [isRecording, setRecording] = useState(false)
  const [isPlaying, setPlaying] = useState(false)

  const [playProgress, setPlayProgress] = useState(0)
  const [recordDuration, setRecordDuration] = useState(0)

  const recordingStarted = useRef(false)
  const playingStarted = useRef(false)

  const stopRecording = async() => {
    const filePath = await AudioRecorderPlayer.stopRecorder()
    recordingStarted.current = false
    setRecording(false)

    const base64String = await RNFS.readFile(filePath, 'base64')
    const compressedData = []
    const decompressedData = []

    for (let index = 0; index < ENCODINGS.LENGTH; index++) {
      const startTime = Date.now()
      compressedData[index] = Buffer.from(base64String).toString(ENCODINGS[index] as BufferEncoding)
      const compressTime = Date.now() - startTime
      decompressedData[index] = Buffer.from(compressedData[index], ENCODINGS[index] as BufferEncoding).toString()
      console.log(`${ENCODINGS[index]} - ${compressTime} - ${Date.now() - startTime - compressTime}`)
    }

    setBase64Content(base64String)
    setCompressedContent(compressedData)
    setDecompressedContent(decompressedData)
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

  const togglePlaying = async(play = true, encoding?: ENCODINGS) => {
    if (playingStarted.current) {
      if (play) {
        await AudioRecorderPlayer.resumePlayer()
      } else {
        await AudioRecorderPlayer.pausePlayer()
      }
    } else if (play) {
      console.log({ encoding })
      if (encoding) {
        await RNFS.writeFile(downloadPath, decompressedContent[encoding], 'base64')
      } else {
        await RNFS.writeFile(downloadPath, base64Content, 'base64')
      }
      playingStarted.current = true
      await AudioRecorderPlayer.startPlayer(downloadPath, onPlayProgress)
    }

    setPlaying(play)
  }

  return (
    <ScrollView contentContainerStyle={styles.Container}>
      <CustomText style={styles.Header}>Audio Recorder</CustomText>
      <View style={styles.Row}>
        <Button
          title={isRecording ? 'Pause Recording' : 'Start Recording'}
          titleStyle={styles.TableButtonTitle}
          onPress={() => toggleRecording(!isRecording)}
          buttonStyle={styles.Button}
          containerStyle={styles.RecordButtonContainer}
        />
        <Button
          title={'Stop Recording'}
          titleStyle={styles.TableButtonTitle}
          onPress={() => stopRecording()}
          buttonStyle={styles.Button}
          containerStyle={styles.RecordButtonContainer}
        />
      </View>
      <CustomText style={styles.RecordedInfo}>Recorded duration - {Math.round(recordDuration) / 1000} secs</CustomText>
      <CustomText style={styles.RecordedInfo}>Base64 length - {base64Content.length}</CustomText>
      <CustomText style={styles.Header}>Compression</CustomText>
      <View style={styles.Column}>
        <CustomText style={styles.CompressionInfoHeader}>Compressed length</CustomText>
        { compressedContent.map((item, index) => {
          return <CustomText style={styles.CompressionInfo} key = {`${index}`}>{formatString(ENCODINGS[index])}{item.length}</CustomText>
        })}
      </View>
      <CustomText style={styles.Header}>Audio Player</CustomText>
      <View style={styles.ProgressContainer}><View style={[styles.Progress, { width: `${playProgress}%` }]}/></View>
      <View style={styles.Row}>
        { compressedContent.map((item, index) => {
          return <Button
            key={`${index}`}
            title={`${isPlaying ? 'Pause ' : 'Play '} ${ENCODINGS[index]}`}
            titleStyle={styles.TableButtonTitle}
            onPress={() => togglePlaying(!isPlaying, index)}
            buttonStyle={styles.Button}
            containerStyle={styles.PlayButtonContainer}
          />
        })}

        <Button
          title={isPlaying ? 'Pause base64' : 'Play base64'}
          titleStyle={styles.TableButtonTitle}
          onPress={() => togglePlaying(!isPlaying)}
          buttonStyle={styles.Button}
          containerStyle={styles.PlayButtonContainer}
        />
      </View>

      <Button
        title={'Stop Playing'}
        titleStyle={styles.TableButtonTitle}
        onPress={() => stopPlaying()}
        buttonStyle={styles.Button}
        containerStyle={styles.StopButtonContainer}
      />
    </ScrollView>
  )
}
