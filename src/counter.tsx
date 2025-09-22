import { decrement, increment } from "./redux/module/counter/counter.slice"
import { useAppDispatch, useAppSelector } from "./hook/reduxHook"


function Counter() {

    const dispatch = useAppDispatch()

    const handleIncrement = () => {
        dispatch(increment(5))
    }

    const handleDecrement = () => {
        dispatch(decrement(3))

    }

    const counter = useAppSelector((store) => store.counter)

    // console.log(counter);





    return (
        <>
            <div className="flex gap-2">
                <button onClick={handleIncrement} className="py-3 px-5.5 bg-blue-500 border cursor-pointer">INCREMENT</button>
                <span className="text-3xl">{counter.count > 0 ? counter.count : 0}</span>
                <button onClick={handleDecrement} className="py-3 px-5.5 bg-blue-500 border cursor-pointer">DECREMENT</button>
            </div>

        </>
    )
}

export default Counter
