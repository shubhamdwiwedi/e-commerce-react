import Men from '../assets/men.png'
import Women from '../assets/women.png'
import Kid from '../assets/kid.png'
const Section2 = () => {
  return (
    <div className='h-screen w-screen '>
      <h1 className='text-4xl mb-2 font-bold capitalize ml-9'>curated collections</h1>

      {/* container for imgs */}
      <div className='h-full w-full '>

      {/* container for men and women */}
      <div className='h-1/2 w-full mb-4 flex gap-7 '>

        {/* div and image of men */}
        <div className='ml-6  rounded-2xl h-full w-full relative overflow-hidden'>

        <img className=' rounded-2xl h-full w-full  object-cover' src={Men} alt="" />
        <div className='absolute top-0 left-0 h-full w-full bg-black/40 '></div>
        <h3 className='text-4xl uppercase font-bold text-white absolute bottom-12 left-6'>mens</h3>
        <h5 className='text-base capitalize text-white absolute bottom-4 left-6'>The modern wardrobe</h5>
        </div>
          {/* div and image of women */}
        <div className='mr-9 mb-5 rounded-2xl h-full w-2/4 relative '>
        <img className=' rounded-2xl h-full w-full object-cover ' src={Women} alt="" />
        <div className='absolute rounded-2xl top-0 left-0 h-full w-full bg-black/40 '></div>
        <h3 className='text-4xl uppercase font-bold text-white absolute bottom-12 left-6'>womens</h3>
        <h5 className='text-base capitalize text-white absolute bottom-4 left-6'>Timeless Silhouettes</h5>
        </div>
      </div>
      {/* div and image for kids */}
      <div className='ml-5  rounded-2xl h-2/5 w-[96%] relative overflow-hidden '>
        <img className=' rounded-2xl h-full w-full object-cover ' src={Kid} alt="" />
         <div className='absolute top-0 left-0 h-full w-full bg-black/40 '></div>
        <h3 className='text-4xl uppercase font-bold text-white absolute bottom-12 left-6'>kids</h3>
        <h5 className='text-base capitalize text-white absolute bottom-4 left-6'>Soft Textures & Comfort</h5>
      </div>
      </div>

    </div>
  )
}

export default Section2