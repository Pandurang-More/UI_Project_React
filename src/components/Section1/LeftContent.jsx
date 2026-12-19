import HeroText from './HeroText'
import Arrow from './Arrow'

const LeftContent = () => {
    return (
        <div className='flex min-h-0 w-full flex-1 flex-col justify-between md:w-[34%] md:flex-none'>
            <HeroText />
            <Arrow />
        </div>
    )
}

export default LeftContent