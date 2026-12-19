import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
  return (
    <main className='flex flex-1 flex-col gap-6 px-6 pb-6 sm:px-10 md:min-h-0 md:flex-row md:items-stretch md:gap-8 md:pt-10 lg:px-14'>
        <LeftContent />
        <RightContent users={props.users}  />
    </main>
  )
}

export default Page1Content