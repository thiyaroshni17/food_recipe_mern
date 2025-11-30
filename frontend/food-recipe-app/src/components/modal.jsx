import React from 'react'



function Modal({children,onclose}) {
  return (
    <>
    <div className='backdrop'  onClick={onclose}></div>
        <dialog className='modal'open>
            {children}
        </dialog>
        </>
    
  )
}

export default Modal