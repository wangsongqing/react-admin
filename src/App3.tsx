
interface Sku {
		id:number,
		sku_code:string,
		sku_name:string,
		stock:number
	}

function App()
{

	const skuList:Sku[] = [
    	{ id: 1, sku_code: 'SKU001', sku_name: '苹果手机', stock: 100 },
    	{ id: 2, sku_code: 'SKU002', sku_name: '华为手机', stock: 50 },
    	{ id: 3, sku_code: 'SKU003', sku_name: '小米手机', stock: 0 },
	]

	return (
		<div>
			<h2>SKU 商品列表</h2>
			{
				skuList.map((sku) => (
					<div key={sku.id}>
						<p>sku 编码: {sku.sku_code}</p>
						<p>sku 名称: {sku.sku_name}</p>
						<p>sku 库存: {sku.stock}</p>
						<p>库存状态: {sku.stock > 0  ? '有库存' : '无库存'}</p>
						<br />
					</div>
				))
			}
		</div>
	)
}



export default App