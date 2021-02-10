const fs = require('fs');
const path = require('path');
const colors = require('colors');
const inquirer = require('inquirer');
const semver = require('semver');

const packageFile = path.resolve(__dirname, '../package.json')
const packageLock = path.resolve(__dirname, '../package-lock.json')
const changesFile = path.resolve(__dirname, '../.changelog')

// Can be major, minor, patch
const VERSION_BUMP = 'patch'

const VERSION_REGEX = /^\d+\.\d+\.\d+\+(testing|staging|release)\.(soft|hard)(\.force)?$/

function welcomeUser() {
  console.log('DEPLOY POKER BAAZI MOBILE APP'.green);
  console.log('');
}

async function explainUser() {
  // console.log('');
  console.log('This utility will: ');
  console.log('');
  console.log('  1) Collect information about a new release (version and changes)');
  console.log('  2) Save release info (./app-version.json and ./app-changes.json)');
  console.log('  3) Commit and push release info to an application repository');
  console.log('  4) Build pipeline will be triggered automatically by this commit');
  console.log('');
  console.log('');
}

async function ensureFiles(files) {
  return Promise.all(
    Object.keys(files).map(fileName => new Promise((resolve, reject) => {
      const fileContents = files[fileName];
      fs.access(fileName, fs.W_OK, err => {
        if (err) {
          if (err.code === 'ENOENT' && err.errno === -2) {
            if (fileContents) {
              fs.writeFile(fileName, fileContents, err => {
                if (err) {
                  console.error(`Could not create ${fileName} file!`);
                  reject(err)
                } else {
                  // console.log(`Checking ${path.basename(fileName).underline} file write access -`, 'CREATED'.bold.green);
                  resolve(true)
                }
              });
            } else {
              console.error(`Could not open ${fileName} file for write!`);
              reject(err)
            }
          }
        } else {
          // console.log(`Checking ${path.basename(fileName).underline} file write access -`, 'OK'.bold.green);
          resolve(true)
        }
      });
    }))
  );
}

async function enquireUser() {

  const packageJson = JSON.parse(fs.readFileSync(packageFile));
  const versionJson = JSON.parse(fs.readFileSync(packageFile));
  const changesJson = JSON.parse(fs.readFileSync(packageFile));

  const nextVersion = semver.inc(packageJson.version, VERSION_BUMP)

  const result = await inquirer.prompt([{
    type: 'input',
    name: 'version',
    message: 'What will be the deployed app version?',
    default: nextVersion,
  }, {
    type: 'list',
    name: 'type',
    message: 'Who is this deployment intended for?',
    choices: [
      { value: 'staging', name: 'Staging - Goes to internal testers, debug screen is enabled', short: 'Staging' },
      { value: 'release', name: 'Release - Goes to end users, production-ready build', short: 'Release'.red },
    ],
  }, {
    type: 'list',
    name: 'mode',
    message: 'How would you like to deploy?',
    choices: [
      { value: 'soft', name: 'Soft - Updates app JS-bundle only using CodePush', short: 'Soft' },
      { value: 'hard', name: 'Hard - Updates binary, uploads to S3 and TestFlight', short: 'Hard' },
    ],
  }, {
    type: 'list',
    name: 'force',
    message: 'Would you like to force this update?',
    choices: [
      { value: true, name: 'Yes - Users will be forced to install this update', short: 'Yes' },
      { value: false, name: 'No - Users will have an option to ignore this update', short: 'No' },
    ],
  }]);

  console.log('')
  console.log('Now, please enter the list of changes/features introduced by this update.')
  console.log('You can paste multiline text from the clipboard - it\'ll format correctly.')
  console.log('Alternatively, you can enter features one-by-one.')
  console.log('Hit [Enter] when finished.')
  console.log('')

  const changes = []

  const inputChange = async () => {
    const input = await inquirer.prompt([{
      type: 'input',
      name: 'line',
      message: '?',
      filter: (v) => {console.log('filter: ', JSON.stringify(v)); return v;},
      // transformer: () => console.log('transformer: ', JSON.stringify(arguments)),
    }])
    const line = input.line.trim()
    if (line.length > 0) {
      changes.push(line)
      return true
    } else {
      return false
    }
  }

  while (await inputChange()) {}

  console.log(result)
  console.log(changes)

}

welcomeUser();
ensureFiles({
  [packageFile]: null,
  [packageLock]: null,
  [changesFile]: '{}',
}).then(async () => {
  await explainUser();
  await enquireUser();
}).catch((err) => {
  process.exit(0)
});

