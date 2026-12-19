import 'remixicon/fonts/remixicon.css'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id='right' className='flex h-[42vh] min-h-64 w-full flex-none flex-nowrap gap-6 overflow-x-auto rounded-4xl px-1 py-2 md:h-full md:min-h-0 md:w-auto md:flex-1 md:gap-7 xl:grid xl:grid-cols-5 xl:gap-3 xl:overflow-hidden'>
        {props.users.map(function(elem,idx){

          return <RightCard key={idx} color={elem.color} id={idx} img={elem.img} intro={elem.intro} tag={elem.tag} />
        })}
    </div>
  )
}

export default RightContent