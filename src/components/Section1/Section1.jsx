import Navbar from './Navbar'
import Page1Content from './Page1Content'

const Section1 = (props) => {
  return (
    <section className='flex min-h-screen w-full flex-col bg-white md:h-screen md:min-h-[560px] md:overflow-hidden'>
        <Navbar />
        <Page1Content users={props.users} />
    </section>
  )
}

export default Section1