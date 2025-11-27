function convertPathToHtml(path) {
  let count = 0
  let htmlPath = ''
  while (path.startsWith('../')) {
    count++
    path = path.slice(3)
  }

  // Calculate htmlPath based on the number of '../' in the original path
  // For example: '../../dist' (count=2) should return '.'
  // For example: '../../../dist' (count=3) should return '..'
  // For example: '../../../../dist' (count=4) should return '../..'
  // For example: '../../../../../dist' (count=5) should return '../../..'
  // For CMS pages, we need to adjust the path to avoid duplication
  if (count === 2) {
    htmlPath = '.'
  } else if (count === 3) {
    htmlPath = '..'
  } else if (count === 4) {
    htmlPath = '../..'
  } else if (count === 5) {
    htmlPath = '../../..'
  }

  // Special case for CMS pages: if the path contains 'cms', we need to remove one level
  // This fixes the issue where CMS links were becoming '/cms/cms/...'
  if (path.includes('cms')) {
    htmlPath = htmlPath === '.' ? '' : htmlPath.slice(0, -3) // Remove one '../'
  }

  return htmlPath
}

export { convertPathToHtml }
