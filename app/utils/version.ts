import { Platform } from 'react-native'
import clean from 'semver/functions/clean'
const pk = require('./../../package.json')

export const getVersion = (short = false) => `${Platform.OS.toLowerCase()}-${short ? clean(pk.version) : pk.version}`
export const getVersionFlags = () => {
  const res = pk.version.match(/(?:\+([0-9A-Z-]+(?:\.[0-9A-Z-]+)*))$/i)
  const matches = pk.version.match(/^(([0-9]+)\.([0-9]+)\.([0-9]+)(?:-([0-9A-Z-]+(?:\.[0-9A-Z-]+)*))?)(?:\+([0-9A-Z-]+(?:\.[0-9A-Z-]+)*))?$/i)

  // console.log({
  //   major: matches[2],
  //   minor: matches[3],
  //   patch: matches[4],
  //   alpha: matches[5].split('.'),
  //   flags: matches[6].split('.'),
  // })

  return res ? res[1] : ''
}
