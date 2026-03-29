import React from 'react'

function Title({text1}) {
    return (
        <div className='flex items-center justify-center'>
            <div className='mt-10'>
               <p className='flex items-center gap-2'>
                <p className='text-2xl sm:text-[40px] font-serif '>{text1}</p> <div className='h-[2px] w-[100px] border border-gray-300'></div></p>
            </div>
        </div>
    )
}

export default Title

