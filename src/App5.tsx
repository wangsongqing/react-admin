import {useState} from 'react'

interface Sku {
	id:number;
	sku_code:string;
	sku_name:string;
	stock:number;
}

interface SkuItemProps {
	sku: Sku
}

interface SkuListProps {
	skuList:Sku[]
}

function SkuItem({sku} : SkuItemProps) {
	return (
		<div>
			<p>sku 编码: {sku.sku_code}</p>
			<p>sku 名称: {sku.sku_name}</p>
			<p>库存: {sku.stock}</p>
			<br />
		</div>
	)
}

function SkuList({skuList}: SkuListProps) {
	return (
		<div>
			{
				skuList.map((sku) => (
				<div key={sku.id}>
					<SkuItem sku={sku}/>
				</div>
				))
			}
		</div>
	)
}

function App() {
	const skuList:Sku[] = [
    	{ id: 1, sku_code: 'SKU001', sku_name: '苹果手机', stock: 100 },
    	{ id: 2, sku_code: 'SKU002', sku_name: '华为手机', stock: 50 },
    	{ id: 3, sku_code: 'SKU003', sku_name: '小米手机', stock: 0 },
	];

	return (
		<div>
			<SkuList skuList={skuList} />
		</div>
	)
}

export default App







