import get from 'lodash/get'
import last from 'lodash/last'
import clean from 'semver/functions/clean'
import gt from 'semver/functions/gt'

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
    ? !gt(clean(info.version), clean(lastSkippedVersion))
    : false

  return isSkippedVersion
}
