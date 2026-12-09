import {useState} from 'react'

interface Sku {
	id:number,
	sku_code:string,
	sku_name:string,
	stock:number
}

function App() {
	const [keyword, setKeyword] = useState('')

	function onChangeKeyword(e) {
		setKeyword(e.target.value)
	}

	const skuList:Sku[] = [
    	{ id: 1, sku_code: 'SKU001', sku_name: '苹果手机', stock: 100 },
    	{ id: 2, sku_code: 'SKU002', sku_name: '华为手机', stock: 50 },
    	{ id: 3, sku_code: 'SKU003', sku_name: '小米手机', stock: 0 },
	];

	const result = skuList.filter((sku) => {
		return sku.sku_code.includes(keyword)
	})

	return (
		<div>
			<input placeholder="请输入 SKU 编码" value={keyword} onChange={onChangeKeyword}/>
			<p> 当前输入内容: {keyword}</p>
			<br />
			<button onClick={() => setKeyword('')}> 重置 </button>


			{result.length === 0 ? '暂无数据' :result.map((sku) => (
				<div key={sku.id}>
					<p> sku编码: {sku.sku_code}</p>
					<p> sku名称: {sku.sku_name}</p>
					<p> 库存: {sku.stock}</p>
				</div>
				))}
		</div>
	)
}

export default App