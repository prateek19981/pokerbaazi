import get from 'lodash/get'
import last from 'lodash/last'

import { UpdateInfo } from './types'
export const isTrueString = (name: boolean | string): boolean =>
  ['true', 'yes'].indexOf(String(name).toLowerCase()) > -1

export const isSkippedVersion = (
  skippedVersions: { [key: string]: string[]},
  info: UpdateInfo
): boolean => {
  const arrSkippedVersions = get(skippedVersions, info.type, [])

  const lastSkippedVersion = last(arrSkippedVersions)

  const isSkippedVersion = lastSkippedVersion
    ? arrSkippedVersions.includes(info.version)
    : false

  return isSkippedVersion
}
