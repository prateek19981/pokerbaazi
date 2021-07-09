import RealAudioRecorderPlayer, { AudioSet } from 'react-native-audio-recorder-player'
import Device from './device'
import { AndroidUtils } from './android-utils.android'

const MAX_RECORD_TIME = 10500

const audioSet: AudioSet = {
  // AVEncoderAudioQualityKeyIOS: AVEncoderAudioQualityIOSType.min,
  AVNumberOfChannelsKeyIOS: 1,
  AVSampleRateKeyIOS: 7000,
  // AVLinearPCMBitDepthKeyIOS: AVLinearPCMBitDepthKeyIOSType.bit8,
  // AVFormatIDKeyIOS: AVEncodingOption.amr,

  // AudioEncoderAndroid: AudioEncoderAndroidType.AMR_NB,
  // AudioSourceAndroid: AudioSourceAndroidType.MIC,
}
const checkAudioPermission = async () => {
  if (Device.isAndroid) {
    try {
      return (
        (await AndroidUtils.checkPermission(AndroidUtils.WRITE_EXTERNAL_STORAGE)) &&
        (await AndroidUtils.checkPermission(AndroidUtils.READ_EXTERNAL_STORAGE)) &&
        (await AndroidUtils.checkPermission(AndroidUtils.RECORD_AUDIO))
      )
    } catch (err) {
      return false
    }
  }
  return true
}

class Recorder {
  audioRecorderPlayer: RealAudioRecorderPlayer
  playing: boolean
  path: string | null

  constructor() {
    this.audioRecorderPlayer = new RealAudioRecorderPlayer()
    this.playing = false
    this.path = null
  }

  stopRecorder = async () => {
    const result = await this.audioRecorderPlayer.stopRecorder()
    this.audioRecorderPlayer.removeRecordBackListener()
    return result
  }

  startRecorder = async (cb?, stop = true) => {
    if (!checkAudioPermission()) return null

    this.audioRecorderPlayer.setSubscriptionDuration(0.1)
    this.audioRecorderPlayer.addRecordBackListener(e => {
      const data = {
        recordSecs: e.currentPosition,
        recordTime: this.audioRecorderPlayer.mmss(Math.floor(e.currentPosition)),
      }
      cb && cb(data.recordSecs)
      if (data.recordSecs > MAX_RECORD_TIME && stop) {
        this.stopRecorder()
      }
    })

    return await this.audioRecorderPlayer.startRecorder(null, audioSet)
  }

  pauseRecorder = async () => {
    await this.audioRecorderPlayer.pauseRecorder()
  }

  resumeRecorder = async () => {
    await this.audioRecorderPlayer.resumeRecorder()
  }

  stopPlayer = async () => {
    this.playing = false
    this.path = null
    this.audioRecorderPlayer.stopPlayer()
    this.audioRecorderPlayer.removePlayBackListener()
  }

  startPlayer = async (path?, cb?) => {
    if (this.playing) {
      this.stopPlayer()
    }
    const message = await this.audioRecorderPlayer.startPlayer(path)
    this.playing = true
    this.path = path
    this.audioRecorderPlayer.addPlayBackListener(e => {
      const data = {
        progress: e.currentPosition,
        totalDuration: e.duration,
        playTime: this.audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)),
        duration: this.audioRecorderPlayer.mmssss(Math.floor(e.duration)),
        message
      }
      cb && cb(data)
      if (e.currentPosition === e.duration) {
        this.stopPlayer()
      }
    })
  }

  pausePlayer = async () => {
    await this.audioRecorderPlayer.pausePlayer()
  }

  resumePlayer = async () => {
    await this.audioRecorderPlayer.resumePlayer()
  }
}

export const AudioRecorderPlayer = new Recorder()
