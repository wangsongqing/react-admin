import {useState} from 'react'

interface SkuSearchProps {
	keyword: string,
	onChangeKeyword: (value: string) => void
}

function SkuSearch({keyword, onChangeKeyword} : SkuSearchProps) {
	return (
		<div>
			<input value={keyword} onChange={(e) => onChangeKeyword(e.target.value)} placeholder='请输入 SKU 编码'/>

			<button onClick={(e) => onChangeKeyword('')}>
				重置
			</button>
		</div>
	)
}

interface Sku {
	id:number;
	sku_code:string;
	sku_name:string;
	stock:number;
}

interface SkuItemProps {
	sku: Sku,
	onDelete: (id: number) => void
}

interface SkuListProps {
	skuList:Sku[],
	onDelete: (id: number) => void
}

function SkuItem({sku, onDelete} : SkuItemProps) {
	return (
		<div>
			<p>sku 编码: {sku.sku_code}</p>
			<p>sku 名称: {sku.sku_name}</p>
			<p>库存: {sku.stock}</p>
			<button onClick={() => onDelete(sku.id)}>删除</button>
			<br />
		</div>
	)
}

function SkuList({skuList, onDelete}: SkuListProps) {
	return (
		<div>
			{
				skuList.map((sku) => (
				<div key={sku.id}>
					<SkuItem sku={sku} onDelete={onDelete}/>
				</div>
				))
			}
		</div>
	)
}

function App() {
	const skuListV:Sku[] = [
    	{ id: 1, sku_code: 'SKU001', sku_name: '苹果手机', stock: 100 },
    	{ id: 2, sku_code: 'SKU002', sku_name: '华为手机', stock: 50 },
    	{ id: 3, sku_code: 'SKU003', sku_name: '小米手机', stock: 0 },
	];

	const [skuList, setSkuList] = useState(skuListV);

	const [keyword,setKeyword] = useState('')

	function onChangeKeyword(value: string) {
		setKeyword(value)
	}

	function handleDelete(id: number) {
    	setSkuList(prevList => prevList.filter(sku => sku.id !== id));
	}

	const resultSkuList = skuList.filter(sku => sku.sku_code.includes(keyword))

	return (
		<div>
			<SkuSearch keyword={keyword} onChangeKeyword={onChangeKeyword}/>

			<SkuList skuList={resultSkuList} onDelete={handleDelete}/>
		</div>
	)

}

export default App