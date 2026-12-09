
import {useState, useEffect} from 'react'

function App() {

    const [stock, setStock] = useState(100)

    useEffect(() => {
        console.log('当前库存:',stock)
    }, [stock])

    function addStock() {
        setStock(stock + 10)
    }

    function reduceStock() {
        if (stock > 10) {
            setStock(stock - 10)
        }
    }

    return (
        <div>
            <h3>当前库存 {stock}</h3>
            <button onClick={addStock}>
                增加库存
            </button>

            <button onClick={reduceStock}>
                减少库存
            </button>
        </div>
    )
}

export default App