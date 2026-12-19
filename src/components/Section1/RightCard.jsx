import RightCardContent from './RightCardContent'

const RightCard = (props) => {
    return (
        <div className='relative h-full w-56 shrink-0 overflow-hidden rounded-[1.75rem] md:w-64 xl:w-full xl:min-w-0'>
            <img className='h-full w-full object-cover' src={props.img} alt={`Audience segment ${props.id + 1}`} />
            <RightCardContent color={props.color} id={props.id} intro={props.intro} tag={props.tag} />
        </div>
    )
}

export default RightCard