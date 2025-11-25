/**
 * --------------------------------------------
 * @file AdminLTE file-upload.ts
 * @description File upload and preview component for AdminLTE.
 * @license MIT
 * --------------------------------------------
 */

import Dropzone from 'dropzone'
import { onDOMContentLoaded } from './util/index'

/**
 * Constants
 * ====================================================
 */

const DATA_KEY = 'lte.file-upload'
const EVENT_KEY = `.${DATA_KEY}`
const EVENT_UPLOADED = `uploaded${EVENT_KEY}`
const EVENT_ERROR = `error${EVENT_KEY}`
const EVENT_CANCELLED = `cancelled${EVENT_KEY}`

const SELECTOR_DATA_TOGGLE = '[data-lte-toggle="file-upload"]'
const SELECTOR_FILE_UPLOAD = '.file-upload'
const SELECTOR_FILE_LIST = '.file-list'
const SELECTOR_FILE_ITEM = '.file-item'
const SELECTOR_FILE_PREVIEW = '.file-preview'
const SELECTOR_FILE_INFO = '.file-info'
const SELECTOR_FILE_NAME = '.file-name'
const SELECTOR_FILE_SIZE = '.file-size'
const SELECTOR_FILE_STATUS = '.file-status'
const SELECTOR_FILE_UPLOAD_TIME = '.file-upload-time'
const SELECTOR_FILE_PROGRESS = '.file-progress'
const SELECTOR_FILE_ACTIONS = '.file-actions'
const SELECTOR_FILE_DELETE = '.file-delete'
const SELECTOR_FILE_CANCEL = '.file-cancel'
const SELECTOR_FILE_RETRY = '.file-retry'

const CLASS_NAME_FILE_UPLOAD = 'file-upload'
const CLASS_NAME_FILE_LIST = 'file-list'
const CLASS_NAME_FILE_ITEM = 'file-item'
const CLASS_NAME_FILE_PREVIEW = 'file-preview'
const CLASS_NAME_FILE_INFO = 'file-info'
const CLASS_NAME_FILE_NAME = 'file-name'
const CLASS_NAME_FILE_SIZE = 'file-size'
const CLASS_NAME_FILE_STATUS = 'file-status'
const CLASS_NAME_FILE_UPLOAD_TIME = 'file-upload-time'
const CLASS_NAME_FILE_PROGRESS = 'file-progress'
const CLASS_NAME_FILE_ACTIONS = 'file-actions'
const CLASS_NAME_FILE_DELETE = 'file-delete'
const CLASS_NAME_FILE_CANCEL = 'file-cancel'
const CLASS_NAME_FILE_RETRY = 'file-retry'
const CLASS_NAME_STATUS_SUCCESS = 'status-success'
const CLASS_NAME_STATUS_ERROR = 'status-error'
const CLASS_NAME_STATUS_UPLOADING = 'status-uploading'
const CLASS_NAME_STATUS_CANCELLED = 'status-cancelled'

/**
 * Type Definitions
 * ====================================================
 */

type FileUploadConfig = {
  url: string
  maxFilesize: number
  acceptedFiles: string
  uploadMultiple: boolean
  parallelUploads: number
  chunkSize: number
  retryChunks: boolean
  retryChunksLimit: number
}

const Default: FileUploadConfig = {
  url: '/upload',
  maxFilesize: 10,
  acceptedFiles: '*',
  uploadMultiple: true,
  parallelUploads: 2,
  chunkSize: 0,
  retryChunks: true,
  retryChunksLimit: 3
}

/**
 * Class Definition
 * ====================================================
 */

class FileUpload {
  _element: HTMLElement
  _config: FileUploadConfig
  _dropzone: Dropzone | null

  constructor(element: HTMLElement, config: Partial<FileUploadConfig> = {}) {
    this._element = element
    this._config = { ...Default, ...config }
    this._dropzone = null
    this._init()
  }

  _init(): void {
    // Initialize Dropzone
    this._dropzone = new Dropzone(this._element, {
      url: this._config.url,
      maxFilesize: this._config.maxFilesize,
      acceptedFiles: this._config.acceptedFiles,
      uploadMultiple: this._config.uploadMultiple,
      parallelUploads: this._config.parallelUploads,
      chunkSize: this._config.chunkSize,
      retryChunks: this._config.retryChunks,
      retryChunksLimit: this._config.retryChunksLimit,
      autoProcessQueue: true,
      addRemoveLinks: false,
      dictDefaultMessage: '拖拽文件到此处或点击上传',
      dictFallbackMessage: '您的浏览器不支持拖拽上传',
      dictFallbackText: '请使用下面的表单上传文件:',
      dictFileTooBig: '文件太大 ({{filesize}}MiB). 最大允许: {{maxFilesize}}MiB.',
      dictInvalidFileType: '您不能上传这种类型的文件.',
      dictResponseError: '服务器响应码: {{statusCode}}',
      dictCancelUpload: '取消上传',
      dictCancelUploadConfirmation: '确定要取消上传吗?',
      dictRemoveFile: '删除文件',
      dictRemoveFileConfirmation: '确定要删除文件吗?',
      dictMaxFilesExceeded: '您不能上传更多的文件了.'
    })

    // Setup event listeners
    this._setupEventListeners()
  }

  _setupEventListeners(): void {
    if (!this._dropzone) return

    // File added event
    this._dropzone.on('addedfile', (file) => {
      this._addFileItem(file)
    })

    // File uploading event
    this._dropzone.on('uploadprogress', (file, progress) => {
      this._updateFileProgress(file, progress)
    })

    // File uploaded event
    this._dropzone.on('success', (file, response) => {
      this._updateFileStatus(file, 'success')
      const event = new CustomEvent(EVENT_UPLOADED, { detail: { file, response } })
      this._element.dispatchEvent(event)
    })

    // File error event
    this._dropzone.on('error', (file, error) => {
      this._updateFileStatus(file, 'error', error)
      const event = new CustomEvent(EVENT_ERROR, { detail: { file, error } })
      this._element.dispatchEvent(event)
    })

    // File cancelled event
    this._dropzone.on('cancelled', (file) => {
      this._updateFileStatus(file, 'cancelled')
      const event = new CustomEvent(EVENT_CANCELLED, { detail: { file } })
      this._element.dispatchEvent(event)
    })

    // File removed event
    this._dropzone.on('removedfile', (file) => {
      this._removeFileItem(file)
    })
  }

  _addFileItem(file: Dropzone.DropzoneFile): void {
    // Create file item element
    const fileItem = document.createElement('div')
    fileItem.className = `${CLASS_NAME_FILE_ITEM} ${CLASS_NAME_STATUS_UPLOADING}`
    fileItem.dataset.fileId = file.upload.uuid

    // Create file preview
    const filePreview = document.createElement('div')
    filePreview.className = CLASS_NAME_FILE_PREVIEW

    // Create file info
    const fileInfo = document.createElement('div')
    fileInfo.className = CLASS_NAME_FILE_INFO

    const fileName = document.createElement('div')
    fileName.className = CLASS_NAME_FILE_NAME
    fileName.textContent = file.name

    const fileSize = document.createElement('div')
    fileSize.className = CLASS_NAME_FILE_SIZE
    fileSize.textContent = this._formatFileSize(file.size)

    const fileStatus = document.createElement('div')
    fileStatus.className = CLASS_NAME_FILE_STATUS
    fileStatus.textContent = '上传中...'

    const fileUploadTime = document.createElement('div')
    fileUploadTime.className = CLASS_NAME_FILE_UPLOAD_TIME
    fileUploadTime.textContent = new Date().toLocaleString()

    // Create file progress
    const fileProgress = document.createElement('div')
    fileProgress.className = CLASS_NAME_FILE_PROGRESS
    fileProgress.innerHTML = `
      <div class="progress">
        <div class="progress-bar" role="progressbar" style="width: 0%" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
      </div>
    `

    // Create file actions
    const fileActions = document.createElement('div')
    fileActions.className = CLASS_NAME_FILE_ACTIONS

    const cancelButton = document.createElement('button')
    cancelButton.className = `${CLASS_NAME_FILE_CANCEL} btn btn-sm btn-danger mr-1`
    cancelButton.innerHTML = '<i class="fas fa-times"></i> 取消'
    cancelButton.addEventListener('click', () => {
      if (this._dropzone) {
        this._dropzone.cancelUpload(file)
      }
    })

    const deleteButton = document.createElement('button')
    deleteButton.className = `${CLASS_NAME_FILE_DELETE} btn btn-sm btn-secondary mr-1`
    deleteButton.innerHTML = '<i class="fas fa-trash"></i> 删除'
    deleteButton.addEventListener('click', () => {
      if (this._dropzone) {
        this._dropzone.removeFile(file)
      }
    })

    const retryButton = document.createElement('button')
    retryButton.className = `${CLASS_NAME_FILE_RETRY} btn btn-sm btn-primary`
    retryButton.innerHTML = '<i class="fas fa-redo"></i> 重试'
    retryButton.style.display = 'none'
    retryButton.addEventListener('click', () => {
      if (this._dropzone) {
        this._dropzone.processFile(file)
      }
    })

    // Append elements
    fileActions.appendChild(cancelButton)
    fileActions.appendChild(deleteButton)
    fileActions.appendChild(retryButton)

    fileInfo.appendChild(fileName)
    fileInfo.appendChild(fileSize)
    fileInfo.appendChild(fileStatus)
    fileInfo.appendChild(fileUploadTime)

    fileItem.appendChild(filePreview)
    fileItem.appendChild(fileInfo)
    fileItem.appendChild(fileProgress)
    fileItem.appendChild(fileActions)

    // Add to file list
    const fileList = this._element.querySelector(SELECTOR_FILE_LIST)
    if (fileList) {
      fileList.appendChild(fileItem)
    }

    // Add preview for images
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const img = document.createElement('img')
        img.src = e.target?.result as string
        img.style.maxWidth = '100px'
        img.style.maxHeight = '100px'
        img.style.objectFit = 'contain'
        filePreview.appendChild(img)

        // Add click to enlarge functionality
        img.addEventListener('click', () => {
          this._enlargeImage(img.src)
        })
      }
      reader.readAsDataURL(file)
    } else if (file.type === 'application/pdf') {
      // Add PDF icon
      const pdfIcon = document.createElement('i')
      pdfIcon.className = 'fas fa-file-pdf fa-3x text-danger'
      filePreview.appendChild(pdfIcon)

      // Add click to preview PDF functionality
      pdfIcon.addEventListener('click', () => {
        this._previewPDF(file)
      })
    } else {
      // Add generic file icon
      const fileIcon = document.createElement('i')
      fileIcon.className = 'fas fa-file fa-3x text-secondary'
      filePreview.appendChild(fileIcon)
    }
  }

  _updateFileProgress(file: Dropzone.DropzoneFile, progress: number): void {
    const fileItem = this._element.querySelector(`[data-file-id="${file.upload.uuid}"]`)
    if (!fileItem) return

    const progressBar = fileItem.querySelector('.progress-bar')
    if (progressBar) {
      progressBar.style.width = `${progress}%`
      progressBar.setAttribute('aria-valuenow', progress.toString())
    }

    const fileStatus = fileItem.querySelector(SELECTOR_FILE_STATUS)
    if (fileStatus) {
      fileStatus.textContent = `上传中... ${Math.round(progress)}%`
    }
  }

  _updateFileStatus(file: Dropzone.DropzoneFile, status: 'success' | 'error' | 'cancelled' | 'uploading', error?: string): void {
    const fileItem = this._element.querySelector(`[data-file-id="${file.upload.uuid}"]`)
    if (!fileItem) return

    // Remove existing status classes
    fileItem.classList.remove(CLASS_NAME_STATUS_SUCCESS, CLASS_NAME_STATUS_ERROR, CLASS_NAME_STATUS_UPLOADING, CLASS_NAME_STATUS_CANCELLED)

    // Add new status class
    fileItem.classList.add(`status-${status}`)

    const fileStatus = fileItem.querySelector(SELECTOR_FILE_STATUS)
    if (fileStatus) {
      switch (status) {
        case 'success':
          fileStatus.textContent = '上传成功'
          fileStatus.className = `${CLASS_NAME_FILE_STATUS} text-success`
          break
        case 'error':
          fileStatus.textContent = error || '上传失败'
          fileStatus.className = `${CLASS_NAME_FILE_STATUS} text-danger`
          break
        case 'cancelled':
          fileStatus.textContent = '已取消'
          fileStatus.className = `${CLASS_NAME_FILE_STATUS} text-warning`
          break
        case 'uploading':
          fileStatus.textContent = '上传中...'
          fileStatus.className = `${CLASS_NAME_FILE_STATUS} text-info`
          break
      }
    }

    // Update action buttons
    const cancelButton = fileItem.querySelector(SELECTOR_FILE_CANCEL) as HTMLElement | null
    const deleteButton = fileItem.querySelector(SELECTOR_FILE_DELETE) as HTMLElement | null
    const retryButton = fileItem.querySelector(SELECTOR_FILE_RETRY) as HTMLElement | null

    if (cancelButton) {
      cancelButton.style.display = status === 'uploading' ? 'inline-block' : 'none'
    }

    if (deleteButton) {
      deleteButton.style.display = 'inline-block'
    }

    if (retryButton) {
      retryButton.style.display = status === 'error' || status === 'cancelled' ? 'inline-block' : 'none'
    }
  }

  _removeFileItem(file: Dropzone.DropzoneFile): void {
    const fileItem = this._element.querySelector(`[data-file-id="${file.upload.uuid}"]`)
    if (fileItem) {
      fileItem.remove()
    }
  }

  _formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  _enlargeImage(src: string): void {
    // Create modal for enlarged image
    const modal = document.createElement('div')
    modal.className = 'modal fade'
    modal.innerHTML = `
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">图片预览</h5>
            <button type="button" class="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div class="modal-body text-center">
            <img src="${src}" style="max-width: 100%; max-height: 80vh; object-fit: contain">
          </div>
        </div>
      </div>
    `

    document.body.appendChild(modal)

    // Show modal
    const bootstrapModal = new (window as any).bootstrap.Modal(modal)
    bootstrapModal.show()

    // Remove modal when closed
    modal.addEventListener('hidden.bs.modal', () => {
      modal.remove()
    })
  }

  _previewPDF(file: Dropzone.DropzoneFile): void {
    // Create modal for PDF preview
    const modal = document.createElement('div')
    modal.className = 'modal fade'
    modal.innerHTML = `
      <div class="modal-dialog modal-xl">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">PDF预览</h5>
            <button type="button" class="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div class="modal-body">
            <iframe src="${URL.createObjectURL(file)}" style="width: 100%; height: 80vh; border: none"></iframe>
          </div>
        </div>
      </div>
    `

    document.body.appendChild(modal)

    // Show modal
    const bootstrapModal = new (window as any).bootstrap.Modal(modal)
    bootstrapModal.show()

    // Remove modal when closed
    modal.addEventListener('hidden.bs.modal', () => {
      URL.revokeObjectURL(file.previewElement?.src as string)
      modal.remove()
    })
  }

  // Public methods
  processQueue(): void {
    if (this._dropzone) {
      this._dropzone.processQueue()
    }
  }

  cancelUpload(file?: Dropzone.DropzoneFile | string): void {
    if (this._dropzone) {
      this._dropzone.cancelUpload(file)
    }
  }

  removeFile(file: Dropzone.DropzoneFile): void {
    if (this._dropzone) {
      this._dropzone.removeFile(file)
    }
  }

  removeAllFiles(cancelUploads?: boolean): void {
    if (this._dropzone) {
      this._dropzone.removeAllFiles(cancelUploads)
    }
  }
}

/**
 * Data Api implementation
 * ====================================================
 */

onDOMContentLoaded(() => {
  const fileUploadElements = document.querySelectorAll(SELECTOR_DATA_TOGGLE)

  fileUploadElements.forEach(element => {
    const config: Partial<FileUploadConfig> = {}

    // Read configuration from data attributes
    if (element.hasAttribute('data-lte-url')) {
      config.url = element.getAttribute('data-lte-url') as string
    }

    if (element.hasAttribute('data-lte-max-filesize')) {
      config.maxFilesize = parseFloat(element.getAttribute('data-lte-max-filesize') as string)
    }

    if (element.hasAttribute('data-lte-accepted-files')) {
      config.acceptedFiles = element.getAttribute('data-lte-accepted-files') as string
    }

    if (element.hasAttribute('data-lte-upload-multiple')) {
      config.uploadMultiple = element.getAttribute('data-lte-upload-multiple') === 'true'
    }

    if (element.hasAttribute('data-lte-parallel-uploads')) {
      config.parallelUploads = parseInt(element.getAttribute('data-lte-parallel-uploads') as string)
    }

    if (element.hasAttribute('data-lte-chunk-size')) {
      config.chunkSize = parseInt(element.getAttribute('data-lte-chunk-size') as string)
    }

    if (element.hasAttribute('data-lte-retry-chunks')) {
      config.retryChunks = element.getAttribute('data-lte-retry-chunks') === 'true'
    }

    if (element.hasAttribute('data-lte-retry-chunks-limit')) {
      config.retryChunksLimit = parseInt(element.getAttribute('data-lte-retry-chunks-limit') as string)
    }

    new FileUpload(element as HTMLElement, config)
  })
})

export default FileUpload