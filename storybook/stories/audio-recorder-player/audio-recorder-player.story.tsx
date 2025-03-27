import React, { JSX, useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'
import * as FileSystem from 'expo-file-system'
import { Buffer } from 'buffer'

import { Device, AudioRecorderPlayer } from '@utils'
import { CustomButton, CustomText } from '@components'

import { styles } from './audio-recorder-player.styles'

const formatString = (str: string, length = 12): string => str.padEnd(length, '-')

enum ENCODINGS {
  'ascii',
  'utf8',
  // 'utf16le',
  // 'ucs2',
  'latin1',
  'binary',
  'hex',
  LENGTH
}

const downloadPath = Device.isIOS
  ? `${FileSystem.cacheDirectory}converted.m4a`
  : `${FileSystem.cacheDirectory}converted.mp3`

export const AudioRecorderPlayerStory = (): JSX.Element => {

  const [base64Content, setBase64Content] = useState('')

  const [compressedContent, setCompressedContent] = useState(Array(ENCODINGS.LENGTH).fill(''))
  const [decompressedContent, setDecompressedContent] = useState(Array(ENCODINGS.LENGTH).fill(''))

  const [isRecording, setRecording] = useState(false)
  const [isPlaying, setPlaying] = useState(false)

  const [playProgress, setPlayProgress] = useState(0)
  const [recordDuration, setRecordDuration] = useState(0)

  const recordingStarted = useRef(false)
  const playingStarted = useRef(false)

  const stopRecording = async (): Promise<void> => {
    // Stop the recording
    const filePath = await AudioRecorderPlayer.stopRecorder()
    recordingStarted.current = false
    setRecording(false)
    // Read the file as base64
    const base64String = await FileSystem.readAsStringAsync(filePath, { encoding: FileSystem.EncodingType.Base64 })
    const compressedData: string[] = []
    const decompressedData: string[] = []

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

  const stopPlaying = async(): Promise<void> => {
    await AudioRecorderPlayer.stopPlayer()
    playingStarted.current = false
    setPlaying(false)
    setPlayProgress(0)
  }

  const onRecordProgress = async (duration: number): Promise<void> => {
    setRecordDuration(duration)
    if (duration >= 10000) {
      await stopRecording()
    }
  }

  const onPlayProgress = async (data: { progress: number; totalDuration: number }): Promise<void> => {
    const { progress, totalDuration } = data
    setPlayProgress((100 * progress) / totalDuration)
    if (progress === totalDuration) {
      await stopPlaying()
    }
  }

  const toggleRecording = async(record = true): Promise<void> => {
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

  const togglePlaying = async (play = true, encoding?: ENCODINGS): Promise<void> => {
    if (playingStarted.current) {
      // If playback has already started, either resume or pause based on the 'play' flag
      if (play) {
        await AudioRecorderPlayer.resumePlayer()
      } else {
        await AudioRecorderPlayer.pausePlayer()
      }
    } else if (play) {
      // If starting playback for the first time
      console.log({ encoding })

      const contentToWrite = encoding ? decompressedContent[encoding] : base64Content
      await FileSystem.writeAsStringAsync(downloadPath, contentToWrite, { encoding: FileSystem.EncodingType.Base64 })

      // Mark playback as started and begin playing the audio
      playingStarted.current = true
      await AudioRecorderPlayer.startPlayer(downloadPath, onPlayProgress)
    }

    setPlaying(play)
  }

  return (
    <ScrollView contentContainerStyle={styles.Container}>
      <CustomText style={styles.Header}>Audio Recorder</CustomText>
      <View style={styles.Row}>
        <CustomButton
          type={'solid'}
          title={isRecording ? 'Pause Recording' : 'Start Recording'}
          onPress={() => toggleRecording(!isRecording)}
          style={styles.Button}
          titleStyle={styles.ButtonTitle}
        />
        <CustomButton
          type={'solid'}
          title={'Stop Recording'}
          onPress={() => stopRecording()}
          style={styles.Button}
          titleStyle={styles.ButtonTitle}
        />
      </View>
      <CustomText style={styles.RecordedInfo}>Recorded duration - {Math.round(recordDuration) / 1000} secs</CustomText>
      <CustomText style={styles.RecordedInfo}>Base64 length - {base64Content.length}</CustomText>
      <CustomText style={styles.Header}>Compression</CustomText>
      <View style={styles.Column}>
        <CustomText style={styles.CompressionInfoHeader}>Compressed length</CustomText>
        { compressedContent.map((item, index) => <CustomText style={styles.CompressionInfo} key = {`${index}`}>{formatString(ENCODINGS[index])}{item.length}</CustomText>)}
      </View>
      <CustomText style={styles.Header}>Audio Player</CustomText>
      <View style={styles.ProgressContainer}><View style={[styles.Progress, { width: `${playProgress}%` }]}/></View>
      <View style={styles.Row}>
        {
          compressedContent.map((_, index) => (
            <CustomButton
              type={'solid'}
              key={`${index}`}
              title={`${isPlaying ? 'Pause ' : 'Play '} ${ENCODINGS[index]}`}
              onPress={() => togglePlaying(!isPlaying, index)}
              style={styles.Button}
              titleStyle={styles.ButtonTitle}
            />
          ))
        }

        <CustomButton
          type={'solid'}
          title={isPlaying ? 'Pause base64' : 'Play base64'}
          onPress={() => togglePlaying(!isPlaying)}
          style={styles.Button}
          titleStyle={styles.ButtonTitle}
        />
      </View>

      <CustomButton
        type={'solid'}
        title={'Stop Playing'}
        onPress={() => stopPlaying()}
        style={styles.Button}
        titleStyle={styles.ButtonTitle}
      />
    </ScrollView>
  )
}
