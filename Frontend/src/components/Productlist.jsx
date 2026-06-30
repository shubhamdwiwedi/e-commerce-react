import Card from "./Card"

const Productlist = (props) => {
  return (
    <div className='w-screen h-3/4 flex overflow-x-auto mt-4 no-scrollbar '>
      {props.productdetails.map(function(elem,idx){
        return <Card key={idx} img={elem.img} productname={elem.productname} price={elem.price} rating={elem.rating} increaseitem={props.increaseitem} decreaseitem={props.decreaseitem}/>
      })}
       
    </div>
  )
}

export default Productlist