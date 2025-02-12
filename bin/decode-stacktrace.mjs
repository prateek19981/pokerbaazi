/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable func-style */
import * as inquirer from '@inquirer/prompts'
import { exec } from 'child_process'
import fs from 'fs'
import path from 'path'
import chalk from 'chalk'
import semver from 'semver'
import { promisify } from 'util'
import fetch from 'node-fetch'

const execAsync = promisify(exec)
const TEMP_DIR = 'tmp'

// Function to bundle the app and generate source maps
async function generateSourceMap(platform, version, mode) {
  const bundleDir = path.join(process.cwd(), TEMP_DIR, platform, mode)
  const bundleOutput = path.join(bundleDir, `PokerBaazi-${mode}-${version}.bundle`)
  const assetDir = path.join(bundleDir, 'assets')
  const sourceMapOutput = path.join(bundleDir, `PokerBaazi-${mode}-${version}.map`)

  try {
    if (!fs.existsSync(bundleDir)) {
      fs.mkdirSync(bundleDir, { recursive: true })
    }

    console.log(chalk.blue(`Generating source map for ${platform} ${version} in ${mode} mode...`))
    // Command to bundle the app with source maps
    // --bundle-output ${bundleOutput} \
    const command = `npx react-native bundle --platform ${platform} --dev false --entry-file index.js --bundle-output ${bundleOutput} --sourcemap-output ${sourceMapOutput} --assets-dest ${assetDir}`

    const { stderr } = await execAsync(command)

    fs.unlinkSync(bundleOutput)
    await execAsync(`rm -rf ${assetDir}`)

    if (stderr) {
      throw new Error(chalk.red(`Error generating source map: ${stderr}`))
    }

    console.log(chalk.green(`Bundle and source map generated at ${bundleDir}`))
    return sourceMapOutput
  } catch (error) {
    console.error(chalk.red(`Failed to generate bundle and source map: ${error.message}`))
    process.exit(1)
  }
}

function rectifyPath(stacktrace) {
  const final = stacktrace?.replace(/\/[^\s]*\/mobile\//g, './')
  return final
}

// Function to download the source map
async function downloadFile(url, outputPath) {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(chalk.red(`Failed to download file: ${url}`))
  }

  const fileStream = fs.createWriteStream(outputPath)
  await new Promise((resolve, reject) => {
    response.body.pipe(fileStream)
    response.body.on('error', reject)
    fileStream.on('finish', resolve)
  })
  console.log(chalk.green(`Downloaded: ${outputPath}`))
}

// Function to remove lines containing "0:0"
function removeLinesWithZeroZero(data) {
  // Split the file content into lines
  const lines = data.split('\n')

  // Filter out lines containing "0:0"
  const filteredLines = lines.filter((line) => !line.includes('0:0'))

  // Join the filtered lines and write to the output file
  const cleanedData = filteredLines.join('\n')

  return cleanedData
}

// Function to write the minified stack trace to a file
async function writeStackTrace(minifiedStackTrace, outputPath, platform) {
  //modify stacktrace for ios
  if (platform === 'ios') {
    try {
      minifiedStackTrace = minifiedStackTrace
        .split('\n')
        .map((line) => {
          const isAvailable = line.includes('jsbundle')
          if (isAvailable) {
            const trimmedLine = line.substring(0, line.lastIndexOf(':')) + ')'
            return trimmedLine
          } else return line
        })
        .join('\n')
    } catch (error) {
      console.log(chalk.red('Failed to tranform stacktrace for ios'))
    }
  }
  await fs.promises.writeFile(outputPath, removeLinesWithZeroZero(minifiedStackTrace), 'utf-8')
  console.log(chalk.green(`Minified stack trace saved to: ${outputPath}`))
}

// Function to deminify the stack trace using metro-symbolicate
async function deminifyStackTrace(sourceMapPath, stackTracePath) {
  const command = `npx metro-symbolicate ${sourceMapPath} < ${stackTracePath}`

  try {
    const { stdout, stderr } = await execAsync(command)
    if (stderr) {
      console.error(chalk.red(`Error in symbolication: ${stderr}`))
    }
    return rectifyPath(stdout)
  } catch (error) {
    console.error(chalk.red(`Failed to deminify stack trace: ${error.message}`))
    process.exit(1)
  }
}

// Function to check for existing source maps across all platforms and modes
function getAllExistingSourceMaps() {
  const sourceMapDir = path.join(process.cwd(), TEMP_DIR)
  const existingSourceMaps = []

  if (fs.existsSync(sourceMapDir)) {
    const platforms = fs.readdirSync(sourceMapDir)
    platforms
      .filter((el) => !el.includes('.txt'))
      .forEach((platform) => {
        const modes = fs.readdirSync(path.join(sourceMapDir, platform))
        modes.forEach((mode) => {
          const files = fs.readdirSync(path.join(sourceMapDir, platform, mode))
          files.forEach((file) => {
            if (file.endsWith('.map')) {
              existingSourceMaps.push({
                platform,
                mode,
                file,
                fullPath: path.join(sourceMapDir, platform, mode, file)
              })
            }
          })
        })
      })
  }

  return existingSourceMaps
}

// Main function to download the source map, process the stack trace, and symbolicate
async function symbolicateStackTrace({ platform, mode, version, minifiedStackTrace, sourceMapPath }) {
  try {
    if (!semver.valid(version)) {
      throw new Error(chalk.red(`Invalid version format: ${version}`))
    }

    const stackTracePath = path.join(process.cwd(), TEMP_DIR, 'minified-stacktrace.txt')

    let finalSourceMapPath
    if (!sourceMapPath) {
      const isRelease = mode.includes('release')
      const baseUrl =
        (isRelease ? 'https://mobile.pokerbaazi.com' : 'https://mobile.alphabetabox.com') + `/sources/${mode}/sourcemaps/${platform}`

      const sourceMapFileName = `PokerBaazi-${mode}-${version}.map`
      const sourceMapUrl = `${baseUrl}/${sourceMapFileName}`

      const sourceMapDir = path.join(process.cwd(), TEMP_DIR, platform, mode)
      if (!fs.existsSync(sourceMapDir)) {
        fs.mkdirSync(sourceMapDir, { recursive: true })
      }
      finalSourceMapPath = path.join(sourceMapDir, sourceMapFileName)

      // Download the source map if not using an existing one
      console.log(chalk.blue(`Downloading source map for ${platform} ${mode} ${version}`))
      await downloadFile(sourceMapUrl, finalSourceMapPath)
    } else {
      finalSourceMapPath = sourceMapPath
    }

    // Write the minified stack trace to a file
    await writeStackTrace(minifiedStackTrace, stackTracePath, platform)

    // Deminify the stack trace
    const deminifiedTrace = await deminifyStackTrace(finalSourceMapPath, stackTracePath)

    console.log(chalk.blue('Deminified Stack Trace:'))
    console.log(deminifiedTrace)
  } catch (error) {
    console.error(chalk.red(`Error: ${error.message}`))
  }
}

// Function to ask whether the user wants to deminify again or exit
async function askToContinue() {
  const response = await inquirer.select({
    message: 'Do you want to deminify another stack trace?',
    choices: [
      { name: 'Yes', value: 'yes' },
      { name: 'No, exit', value: 'no' }
    ]
  })

  return response === 'yes'
}

// Function to handle the prompt for existing source maps
async function promptForExistingSourceMap(existingSourceMaps) {
  const choices = existingSourceMaps.map((map) => ({
    name: `${map.platform} - ${map.mode} - ${map.file}`,
    value: {
      platform: map.platform,
      mode: map.mode,
      file: map.file,
      fullPath: map.fullPath
    }
  }))
  const { stdout } = await execAsync('git branch --show-current')

  choices.unshift({ name: `I want to generate a new source map locally from current branch: ${stdout.trim()}`, value: 'generate' })
  choices.unshift({ name: 'I want to download a new source map', value: 'new' })

  const existingSourceMapResponse = await inquirer.select({
    message: 'Existing source maps found. Would you like to use one?',
    choices
  })

  return existingSourceMapResponse
}

// Function to prompt for new inputs
async function getNewInputs() {
  const platformResponse = await inquirer.select({
    message: 'Select the platform:',
    choices: [
      { name: 'iOS', value: 'ios' },
      { name: 'Android', value: 'android' }
    ]
  })

  const modeResponse = await inquirer.select({
    message: 'Select the mode:',
    choices: [
      { name: 'Release', value: 'release' },
      { name: 'Staging-Prod', value: 'staging-prod' }
    ]
  })

  const versionResponse = await inquirer.input({
    message: 'Enter the app version (e.g., 4.65.21):',
    validate: (input) => (semver.valid(input) ? true : 'Please enter a valid version')
  })

  const stacktraceResponse = await inquirer.editor({
    message: 'Paste the minified stack trace:',
    validate: (input) => (input.length > 0 ? true : 'Stack trace cannot be empty'),
    default: ''
  })

  return {
    platform: platformResponse,
    mode: modeResponse,
    version: versionResponse,
    minifiedStackTrace: stacktraceResponse
  }
}

async function getGenerateSMInputs() {
  const versionResponse = await inquirer.input({
    message: 'Enter the app version (e.g., 4.65.21):',
    validate: (input) => (semver.valid(input) ? true : 'Please enter a valid version')
  })
  const platformResponse = await inquirer.select({
    message: 'Select the platform:',
    choices: [
      { name: 'iOS', value: 'ios' },
      { name: 'Android', value: 'android' }
    ]
  })
  const sourceMapPath = `${TEMP_DIR}/${platformResponse}/release/PokerBaazi-release-${versionResponse}.map`
  return {
    version: versionResponse,
    platform: platformResponse,
    sourceMapPath: sourceMapPath
  }
}

// Run the script with user inputs and a loop for multiple stack traces
;(async () => {
  let continueDeminifying = true

  while (continueDeminifying) {
    // Check for existing source maps before asking for other inputs
    const existingSourceMaps = getAllExistingSourceMaps()

    let inputs
    const selectedSourceMap = await promptForExistingSourceMap(existingSourceMaps)
    if (selectedSourceMap === 'new') {
      inputs = await getNewInputs()
    } else if (selectedSourceMap == 'generate') {
      const { version, platform, sourceMapPath } = await getGenerateSMInputs()

      await generateSourceMap(platform, version, 'release')

      // Use existing source map, no need to ask for platform, mode, and version
      const stacktraceResponse = await inquirer.editor({
        message: 'Paste the minified stack trace:',
        validate: (input) => (input.length > 0 ? true : 'Stack trace cannot be empty'),
        default: ''
      })
      inputs = {
        platform,
        mode: 'release',
        version,
        minifiedStackTrace: stacktraceResponse,
        sourceMapPath
      }
      await symbolicateStackTrace({ ...inputs })
      continue
    } else {
      // Use existing source map, no need to ask for platform, mode, and version
      const stacktraceResponse = await inquirer.editor({
        message: 'Paste the minified stack trace:',
        validate: (input) => (input.length > 0 ? true : 'Stack trace cannot be empty'),
        default: ''
      })
      inputs = {
        platform: selectedSourceMap.platform,
        mode: selectedSourceMap.mode,
        version: selectedSourceMap.file.match(/-(\d+\.\d+\.\d+)\.map$/)[1],
        minifiedStackTrace: stacktraceResponse
      }
      await symbolicateStackTrace({ ...inputs, sourceMapPath: selectedSourceMap.fullPath })
      continue
    }

    // Symbolicate the stack trace
    await symbolicateStackTrace(inputs)

    // Ask if the user wants to deminify another stack trace
    continueDeminifying = await askToContinue()
  }

  console.log(chalk.green('Exiting the symbolicator...'))
})()
