import RealAudioRecorderPlayer, {
  AudioEncoderAndroidType,
  AudioSet,
  AudioSourceAndroidType,
  AVEncoderAudioQualityIOSType,
  AVEncodingOption,
  OutputFormatAndroidType,
} from 'react-native-audio-recorder-player'

const MAX_RECORD_TIME = 10

const audioSet: AudioSet = {
  AVNumberOfChannelsKeyIOS: 1,
  AVSampleRateKeyIOS: 7000,
  AudioEncoderAndroid: AudioEncoderAndroidType.AAC,
  AudioSamplingRateAndroid: 44100,
  AudioSourceAndroid: AudioSourceAndroidType.MIC,
  AVEncoderAudioQualityKeyIOS: AVEncoderAudioQualityIOSType.medium,
  AVFormatIDKeyIOS: AVEncodingOption.aac,
  OutputFormatAndroid: OutputFormatAndroidType.AAC_ADTS,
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

  startRecorder = async (cb?, maxTime = MAX_RECORD_TIME, stop = true) => {
    this.audioRecorderPlayer.setSubscriptionDuration(0.1)
    this.audioRecorderPlayer.addRecordBackListener(e => {
      const data = {
        recordSecs: e.currentPosition,
        recordTime: this.audioRecorderPlayer.mmss(Math.floor(e.currentPosition)),
      }
      cb && cb(data.recordSecs)
      if (data.recordSecs > (maxTime * 1000 + 500) && stop) {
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
        message,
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
