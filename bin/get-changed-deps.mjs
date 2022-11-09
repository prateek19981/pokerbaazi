import { exec } from 'child_process'

// return whether the values of two objects differ
const compareObjects = (obj1, obj2) => {
  const keySet = new Set([...Object.keys(obj1), ...Object.keys(obj2)])

  return Array.from(keySet)
    .filter((key) => obj1[key] !== obj2[key])
    .map(key => `${key.padEnd(50)} |  ${(obj1[key] || 'New Dependency').padEnd(15)} ->  ${obj2[key] || 'Removed Dependency'}`)
}

const execCommand = function (command, options) {
  return new Promise((resolve, reject) => {
    exec(command, options, (err, stdout, stderr) => {
      if (err) {
        console.error(`Error executing command: ${err.message}`)
        reject(err)
        return
      }
      if (stderr) {
        console.error(`stderr: ${stderr}`)
        return
      }
      resolve(stdout)
    })
  })
}
// read the current and last package.json files
const checkChanges = () =>
  Promise.all([
    execCommand('git show HEAD@{1}:package.json'),
    execCommand('git show HEAD:package.json')]
  ).then(
    (packages) => {
      // read the current and last package.json files as objects
      const pkg1 = JSON.parse(packages[0])
      const pkg2 = JSON.parse(packages[1])

      const dependenciesChanged = compareObjects(pkg1.dependencies, pkg2.dependencies) || compareObjects(pkg1.devDependencies, pkg2.devDependencies)
      if(dependenciesChanged.length) {
        console.log(`${dependenciesChanged.join()}`)
      }
      return compareObjects(pkg1.dependencies, pkg2.dependencies) || compareObjects(pkg1.devDependencies, pkg2.devDependencies)
    },
    (error) => {
      const catchableError = /^fatal: Invalid object name/
      if (!catchableError.test(error)) {
        throw new Error(catchableError)
      }
    },
  )

await checkChanges()
