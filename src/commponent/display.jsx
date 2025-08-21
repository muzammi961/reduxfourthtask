import { inc,dec } from "../slicesection";
import { useDispatch,useSelector } from "react-redux";
function Display(){
let {count}=useSelector((state)=>state.data)
let dispatchh=useDispatch()

    return(<>
    <h1>count  :{count}</h1>
    <button onClick={()=>dispatchh(inc())}>increce</button>
    <button onClick={()=>dispatchh(dec())}>decrees</button>
    </>)
}
export default Display;