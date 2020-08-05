import Constants from 'expo-constants'
export const isExpo = Constants.appOwnership === 'expo';

export const cashGameVariants = {
  '1': 'Hold\'em',
  '2': 'PLO',
  '17': '5 PLO',
  '18': 'Texas 6+',
}
