import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'

export default function BaseModal({
  isOpen, 
  onClose, 
  title="", 
  onConfirm=undefined, 
  onCancel=undefined,
  showAction=true,
  showCancelButton=true,
  confirmText="Ok", 
  cancelText="Cancel",
  confirmClass="",
  cancelClass="",
  isFullScreen=true,
  reverseActionButtons=false,
  children }) {
  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-10">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-500/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
      />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="fixed inset-0 flex h-screen w-screen items-center justify-center p-4">
          <DialogPanel
            transition
            className="flex justify-center items-center flex-column relative transform w-screen h-screen overflow-hidden rounded-lg text-left transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 w-full data-closed:sm:translate-y-0 data-closed:sm:scale-95"
          >
            <div className={"card" + (isFullScreen? " w-full h-full": "")}>
              <div className={`px-4 pt-5 pb-4 sm:p-6 sm:pb-4 ${isFullScreen? "w-full h-full": ''}`}>
                <div className="sm:flex sm:items-start w-full h-full">
                  <div className="mt-3 text-center sm:mt-0 sm:text-left h-full w-full">
                    <DialogTitle as="h3" className="text-base font-semibold text-gray-900">
                    {title}
                    </DialogTitle>
                    <div className="mt-2 w-full h-full">
                      <div className="text-sm text-gray-500">
                        {children}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              { showAction && 
                <div className={`px-4 py-3 sm:flex ${reverseActionButtons? 'sm:flex-row-reverse': 'sm:flex-row'} sm:px-6 actions`}>
                  <button
                    type="button"
                    onClick={onConfirm || onClose}
                    className={confirmClass}
                  >
                    {confirmText}
                  </button>
                  { showCancelButton && 
                    <button
                      type="button"
                      data-autofocus
                      onClick={onCancel || onClose}
                      className={cancelClass}
                    >
                      {cancelText}
                    </button>
                  }
                </div>
              }
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  )
}
