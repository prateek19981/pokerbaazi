import AudioRecorderPlayer, {
  AudioEncoderAndroidType,
  AudioSet,
  AudioSourceAndroidType,
  AVEncoderAudioQualityIOSType,
  AVEncodingOption,
} from 'react-native-audio-recorder-player'
import Device from './device'
import { AndroidUtils } from './android-utils.android'

const MAX_RECORD_TIME = 10500
// const audioSet: AudioSet = {
//   AudioEncoderAndroid: AudioEncoderAndroidType.AAC,
//   AudioSourceAndroid: AudioSourceAndroidType.MIC,
//   AVEncoderAudioQualityKeyIOS: AVEncoderAudioQualityIOSType.high,
//   AVNumberOfChannelsKeyIOS: 2,
//   AVFormatIDKeyIOS: AVEncodingOption.aac,
// }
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
  audioRecorderPlayer: AudioRecorderPlayer
  playing: boolean
  path: string | null
  constructor() {
    this.audioRecorderPlayer = new AudioRecorderPlayer()
    this.playing = false
    this.path = null
  }

  onStopRecord = async () => {
    const result = await this.audioRecorderPlayer.stopRecorder()
    this.audioRecorderPlayer.removeRecordBackListener()
  }

  onStartRecord = async (cb, stop = true) => {
    if (!checkAudioPermission()) return
    const result = await this.audioRecorderPlayer.startRecorder()
    this.audioRecorderPlayer.addRecordBackListener(e => {
      const data = {
        recordSecs: e.currentPosition,
        recordTime: this.audioRecorderPlayer.mmss(Math.floor(e.currentPosition)),
      }
      cb(data.recordSecs)
      if (data.recordSecs > MAX_RECORD_TIME && stop) {
        this.onStopRecord()
      }
    })
  }

  onPauseRecord = async () => {
    await this.audioRecorderPlayer.pauseRecorder()
  }

  onResumeRecord = async () => {
    await this.audioRecorderPlayer.resumeRecorder()
  }

  onStopPlay = async () => {
    this.playing = false
    this.path = null
    this.audioRecorderPlayer.stopPlayer()
    this.audioRecorderPlayer.removePlayBackListener()
  }

  onStartPlay = async (path, cb) => {
    if (this.playing) {
      this.onStopPlay()
    }
    const msg = await this.audioRecorderPlayer.startPlayer(path)
    this.playing = true
    this.path = path
    this.audioRecorderPlayer.addPlayBackListener(e => {
      const data = {
        currentPositionSec: e.currentPosition,
        currentDurationSec: e.duration,
        playTime: this.audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)),
        duration: this.audioRecorderPlayer.mmssss(Math.floor(e.duration)),
      }
      cb(data.currentDurationSec, data.currentPositionSec, msg)
      if (e.currentPosition === e.duration) {
        this.onStopPlay()
      }
    })
  }

  onPausePlay = async () => {
    await this.audioRecorderPlayer.pausePlayer()
  }

  onResumePlay = async () => {
    await this.audioRecorderPlayer.resumePlayer()
  }
}

export const AudioRecorder = new Recorder()
