
import {useState} from 'react'


function Header() {
  return <h2>WMS 仓库管理系统</h2>
}

function SkuList() {
  return (
    <div>
      <h3>SKU 管理</h3>
      <p>SKU001 - 测试商品 - 库存：100</p>
      <p>SKU002 - 测试商品2 - 库存：200</p>
    </div>
  )
}

// function WarehouseList(props:{name: string})
// {
//   return (
//     <div>
//       <h3>仓库管理</h3>
//       <p>{props.name}</p>
//     </div>
//   )
// }


function WarehouseList({name} : {name: string}) {
  return (
    <div>
       <h3>仓库管理</h3>
       <p>{name}</p>
     </div>
  )
}

interface Sku {
  id: number,
  sku_code:string,
  sku_name:string,
  stock:number
}

interface SkuItemProps{
  sku:Sku
}

function SkuItem({sku} : SkuItemProps) {
  return (
    <div>
      <h3>SKU 信息</h3>
      <p>sku_id:{sku.id}</p>
      <p>SKU 编码:{sku.sku_code}</p>
      <p>SKU 名称:{sku.sku_name}</p>
      <p>库存数量:{sku.stock}</p>
    </div>
  )
}

function App() {
  // const sku:Sku = {
  //       id:1,
  //       sku_code:'SKU001',
  //       sku_name:'测试',
  //       stock:100
  // }
  
  // return (
  //   <div>
  //     {/*<Header />*/}
  //     {/*<SkuList />
  //     <WarehouseList name="深圳仓库"/>
  //     <WarehouseList name="东莞仓库"/>
  //     <WarehouseList name="上海仓库"/>
  //     <SkuItem sku={sku}/>*/}
  //   </div>
  // )

    const [stock, setStock] = useState(100)

    function addStock() {
        setStock(stock + 10)
    }

function reduceStock() {
    if (stock > 0) {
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