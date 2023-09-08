import inquirer from 'inquirer'
import { exec } from 'child_process'
import fs  from 'fs'
import path  from 'path'
import chalk  from 'chalk'
import semver  from 'semver'

const __dirname = path.dirname('./') + '/new-poker-base'
const packageFile = path.resolve(__dirname, '../package.json')
const packageLock = path.resolve(__dirname, '../package-lock.json')
const historyFile = path.resolve(__dirname, '../app/config/history.json')
const deployFile = path.resolve(__dirname, '../app/config/deploy.json')
const deployScript = path.resolve(__dirname, '../bin/deploy.mjs')
const buildGradleFile = path.resolve(__dirname, '../android/app/build.gradle')

const COMMIT_MSG = 'BUILD: $VERSION$'
const APK_STAGING_URL = 'https://mobile.alphabetabox.com/sources/$TYPE$/PokerBaazi-$TYPE$-$VERSION$.apk'
const APK_RELEASE_URL = 'https://mobile.pokerbaazi.com/sources/PokerBaazi-$TYPE$-$VERSION$.apk'
const IPA_TEST_URL = 'itms-apps://apps.apple.com/in/app/pokerbaazi-online-poker/id1389802793'
const IPA_PROD_URL = 'itms-apps://apps.apple.com/in/app/pokerbaazi-online-poker/id1369524104'

process.env['VISUAL'] = 'nano'
process.env['EDITOR'] = 'nano'

let config = null

const trimOutput = function(output) {
  return output.replace(/^\s+|\s+$/g, '')
}

const refreshFile = function(file, json) {
  return new Promise((resolve, reject) => {
    fs.writeFile(file, JSON.stringify(json, null, '  ') + '\n', err => {
      if (err) {
        console.error(`Could not save ${file} file!`)
        reject(err)
      } else {
        // console.log(`Checking ${path.basename(fileName).underline} file write access -`, chalk.bold.green('CREATED'));
        resolve(true)
      }
    })
  })
}
const ignoreStdErrors = [
  'Everything up-to-date',
  'new tag',
  'Create pull request',
  'Switched to branch',
  'Already on'
]

const regex = new RegExp(ignoreStdErrors.reduce((acc, current) => `${acc}|${current}`, '').substr(1))

const execCommand = function(command) {
  return new Promise((resolve, reject) => {
    exec(command, (err, stdout, stderr) => {
      if (err) {
        console.error(`Error executing command: ${err.message}`)
        reject(err)
        return
      }
      if (stderr) {
        if (regex.test(stderr)) {
          resolve(stdout)
        } else {
          console.error(`stderr: ${stderr}`)
          reject(stderr)
        }
        return
      }
      resolve(stdout)
    })
  })
}

async function updateAndroidBuildVersionCode(newVersion) {
  const versionCodeString = await execCommand(`grep -n "versionCode.toInteger()"  ${buildGradleFile}`)
  const currentVersionCode = +versionCodeString.split(':').reverse()[0]
  await execCommand(`sed -i '' -e 's/versionCode.toInteger() : ${currentVersionCode}/versionCode.toInteger() : ${currentVersionCode + 1}/g' ${buildGradleFile}`)

  const versionNameString = await execCommand(`grep -n "project.hasProperty('versionName') ? versionName"  ${buildGradleFile}`)
  const currentVersionName = versionNameString.split(':').reverse()[0].trim()
  await execCommand(`sed -i '' -e 's/${currentVersionName}/"${newVersion}"/g' ${buildGradleFile}`)
}

function welcomeUser() {
  console.log(chalk.green('DEPLOY POKER BAAZI MOBILE APP'))
  console.log('')
}

async function explainUser() {
  console.log('')
  console.log('  1) Collect information about a new release (version and changes)')
  console.log('  2) Save release info: package.json, package-lock.json, history.json')
  console.log('  3) Commit and push release info to an application repository')
  console.log('  4) Build pipeline will be triggered automatically by this commit')
  console.log('')
}

async function ensureFiles(files) {
  return Promise.all(
    Object.keys(files).map(fileName => new Promise((resolve, reject) => {
      const fileContents = files[fileName]
      fs.access(fileName, fs.W_OK, err => {
        if (err) {
          if (err.code === 'ENOENT' && err.errno === -2) {
            if (fileContents) {
              fs.writeFile(fileName, fileContents, err => {
                if (err) {
                  console.error(`Could not create ${fileName} file!`)
                  reject(err)
                } else {
                  // console.log(`Checking ${path.basename(fileName).underline} file write access -`, chalk.bold.green('CREATED'));
                  resolve(true)
                }
              })
            } else {
              console.error(`Could not open ${fileName} file for write!`)
              reject(err)
            }
          }
        } else {
          // console.log(`Checking ${path.basename(fileName).underline} file write access -`, 'OK'.bold.green);
          resolve(true)
        }
      })
    }))
  )
}

async function enquireUser() {

  const currentBranch = trimOutput(await execCommand('git branch --show-current'))

  const packageJson = JSON.parse(fs.readFileSync(packageFile))
  const historyJson = JSON.parse(fs.readFileSync(historyFile))

  const changesList = []

  const isRelease = (currentBranch.includes('master'))

  const updateInfo1 = await inquirer.prompt([{
    type: 'list',
    name: 'type',
    message: 'Who is this deployment intended for?',
    choices: isRelease ? [
      { value: 'release', name: 'Release - Goes to end users, production-ready build', short: chalk.red('Release') },
    ] : [
      { value: 'staging-prod', name: 'Staging (Prod) - Goes to internal testers, debug screen is enabled', short: 'Staging-Prod' },
      { value: 'staging-test', name: 'Staging (Test) - Goes to internal testers, debug screen is enabled', short: 'Staging-Test' },
    ],
  },{
    type: 'input',
    name: 'version',
    message: 'What will be the deployed app version?',
    default: () => semver.inc(packageJson.version, currentBranch.includes('master') ? 'minor' : 'patch'),
    validate: (value) => {
      const versionExists = historyJson.findIndex(item => item.version.replace(/\+.+$/, '') === value) >= 0
      return versionExists ? `Version ${value} has already been deployed!` : true
    }
  }, {
    type: 'list',
    name: 'mode',
    message: 'How would you like to deploy?',
    choices: isRelease ? [
      { value: 'hard', name: 'Hard - Updates binary, uploads to S3 and TestFlight', short: 'Hard' },
      { value: 'both', name: 'Soft - Updates app JS-bundle using CodePush and uploads binary to S3 and TestFlight', short: 'Both' },
    ] : [
      { value: 'hard', name: 'Hard - Updates binary, uploads to S3 and TestFlight', short: 'Hard' },
      { value: 'soft', name: 'Soft - Updates app JS-bundle only using CodePush', short: 'Soft' },
      // { value: 'both', name: 'Both - Updates app JS-bundle using CodePush and uploads binary to S3 and TestFlight', short: 'Both' },
    ],
  }])

  config = {...config, ...updateInfo1}

  if(updateInfo1.type !== 'release' && updateInfo1.mode === 'soft'){
    const updateInfo2 = await inquirer.prompt({
      type: 'input',
      name: 'targetVersion',
      message: 'What will be the target version for this update?',
      default: () => semver.parse(packageJson.version).version,
    })
    config = {...config, ...updateInfo2}
  }

  if(updateInfo1.mode === 'soft'){
    const updateInfo3 = await inquirer.prompt({
      type: 'list',
      name: 'showUpdateNudge',
      message: 'Do you want to show the nudge to the user?',
      choices: [
        { value: true, name: 'Yes - Users will see nudge install this update', short: 'Yes' },
        { value: false, name: 'No - Users will not see nudge install this update', short: 'No' },
      ],
    })
    config = {...config, ...updateInfo3}
  }


  const updateMeta = await inquirer.prompt([{
    type: 'list',
    name: 'force',
    message: 'Would you like to force this update?',
    choices: [
      // { value: true, name: 'Yes - Users will be forced to install this update', short: 'Yes' },
      { value: false, name: 'No - Users will have an option to ignore this update', short: 'No' },
    ],
  }, {
    type: 'editor',
    name: 'changes',
    message: 'What are the changes introduced by this update?\n\n',
    default: () => {
      console.log('') // Adds a line break
      return 'Performance improvements & bug fixes'
    },
    filter: (text) => {
      const list = text.trim().split('\n').map(line => line.trim())
      changesList.push(...list)
      return list
    },
    suffix:
      '  Now, please enter the list of changes/features introduced by this update.\n' +
      '  You can paste multiline text from the clipboard - it\'ll format correctly.\n' +
      '  To finish editing press CTRL+X, SHIFT+Y and then ENTER.\n\n ',
  }, {
    type: 'confirm',
    name: 'confirm',
    default: () => {
      console.log('')
      changesList.forEach(line => console.log(chalk.green('  #'), line))
      console.log('')
      return false
    },
    message: chalk.red.bold('ATTENTION!') + ' Everything is ready to start deployment! Confirm?',
  }])

  config = {...config, ...updateMeta }

  console.log('')

}

const postDeployProcess = async () => {
  const currentBranch = trimOutput(await execCommand('git branch --show-current'))

  const userInput = await inquirer.prompt([{
    type: 'list',
    name: 'updateDev',
    message: 'Do you want to update dev branch with current branch?',
    choices: [
      { value: true, name: 'Yes'},
      { value: false, name: 'No'}
    ],
  }])

  if(userInput.updateDev){
    const progressFeedback = setInterval(() => process.stdout.write('.'), 1000)
    process.stdout.write(chalk.bold('\n\nUpdating dev branch, please wait'))
    await execCommand(`HUSKY=0 git checkout dev`)
    process.stdout.write(chalk.bold(`\n\nMerging ${currentBranch} into dev branch`))
    await execCommand(`HUSKY=0 git merge ${currentBranch}`)
    process.stdout.write(chalk.bold(`\n\nPushing latest code to remote dev branch`))
    await execCommand(`HUSKY=0 git push --no-verify`)
    process.stdout.write(chalk.bold.green('\n\nDone!'))
    process.stdout.write('\n\n')
    clearInterval(progressFeedback)
  }
}

async function saveChanges() {

  if (config.confirm) {
    const time = (new Date()).toISOString()
    const packageFileJson = JSON.parse(fs.readFileSync(packageFile))
    const packageLockJson = JSON.parse(fs.readFileSync(packageLock))
    const historyFileJson = JSON.parse(fs.readFileSync(historyFile))
    const deployJson = JSON.parse(fs.readFileSync(deployFile))

    const isRelease = config.type === 'release'
    const isHard = config.mode === 'hard'
    const deployBoth = config.mode === 'both'

    const deployedVersion =
      (config.version + '+') +
      (config.type + '.') +
      (deployBoth ? 'soft' : config.mode) +
      (config.force ? '.force' : '')

    packageFileJson.version = deployedVersion
    packageLockJson.version = deployedVersion
    packageLockJson.packages[''].version = deployedVersion

    if(!isHard){
      deployJson.hardMandatory[config.type] = deployBoth
    }

    const update = {
      time,
      version: deployedVersion,
      targetVersion: config.targetVersion,
      showUpdateNudge: config.showUpdateNudge,
      changes: config.changes,
    }

    const APK_URL = isRelease ? APK_RELEASE_URL : APK_STAGING_URL
    update['ipa_url'] = config.type === 'staging-test' ? IPA_TEST_URL : IPA_PROD_URL
    update['apk_url'] = APK_URL.replaceAll('$TYPE$', config.type).replaceAll('$VERSION$', config.version)

    if (isHard && isRelease) await updateAndroidBuildVersionCode(config.version)

    const updatedHistoryJson = historyFileJson.filter(historyItem => historyItem.version.includes('release'))
    updatedHistoryJson.unshift(update)

    await refreshFile(historyFile, updatedHistoryJson)
    await refreshFile(packageLock, packageLockJson)
    await refreshFile(packageFile, packageFileJson)
    await refreshFile(deployFile, deployJson)

    const progressFeedback = setInterval(() => process.stdout.write('.'), 1000)

    process.stdout.write(chalk.bold('  Working, please wait '))
    await execCommand(`git add '${historyFile}' '${packageFile}' '${packageLock}' '${deployFile}' '${deployScript}' '${buildGradleFile}'`)
    await execCommand(`git commit --no-verify -m '${COMMIT_MSG.replace('$VERSION$', deployedVersion)}'`)
    if (isRelease) {
      await execCommand(`git tag -a ${deployedVersion} -m ${config.changes.reduce((res, change) => `${res}' * ${change}\n'`, '')}`)
      await execCommand(`git push origin ${deployedVersion}`)
    }
    await execCommand(`git push --no-verify`)
    process.stdout.write('' + chalk.bold.green('Done!'))
    process.stdout.write('\n\n')

    clearInterval(progressFeedback)
    if(isRelease) {
      await postDeployProcess()
    }
  }

  return true

}

welcomeUser()
ensureFiles({
  [packageFile]: null,
  [packageLock]: null,
  [historyFile]: '[]',
  [buildGradleFile]: null,
}).then(async () => {
  await explainUser()
  await enquireUser()
  await saveChanges()
  process.exit(0)
}).catch(() => {
  process.exit(0)
})
