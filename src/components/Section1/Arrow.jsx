const Arrow = () => {
    return (
        <a
            href='#right'
            aria-label='Explore audience segments'
            className='mt-8 flex h-14 w-14 shrink-0 items-center justify-center self-start rounded-full bg-black text-white transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black md:h-16 md:w-16'
        >
            <i className='ri-arrow-right-up-line text-3xl md:text-4xl' aria-hidden='true'></i>
        </a>
    )
}

export default Arrow