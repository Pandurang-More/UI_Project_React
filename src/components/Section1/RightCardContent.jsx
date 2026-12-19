const RightCardContent = (props) => {
    return (
        <div className='absolute left-0 top-0 flex h-full w-full flex-col justify-between bg-gradient-to-t from-black/75 via-black/10 to-transparent p-6 sm:p-7 xl:p-3'>
            <h2 className='flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg font-semibold xl:h-8 xl:w-8 xl:text-sm'>{props.id+1}</h2>
            <div>
                <p className='mb-8 text-base leading-relaxed text-white [text-shadow:0_1px_4px_rgb(0_0_0_/_70%)] xl:mb-4 xl:text-xs xl:leading-snug'>{props.intro}</p>
                <div className='flex items-center justify-between gap-2'>
                    <span style={{backgroundColor:props.color}} className='rounded-full px-5 py-2 text-sm font-medium text-white xl:px-2 xl:py-1 xl:text-[10px]'>{props.tag}</span>
                    <span className='px-2 py-2 text-white xl:px-1 xl:py-1' aria-hidden='true'><i className="ri-arrow-right-line"></i></span>
                </div>
            </div>
        </div>
    )
}

export default RightCardContent