import { useState } from 'react';
import { Table, Input, Button, Space, Tag } from 'antd';
import type { TableColumnsType } from 'antd';

interface Sku {
    id: number;
    sku_code: string;
    sku_name: string;
    stock: number;
}

function Sku() {
    // SKU 模拟数据
    const [skuList] = useState<Sku[]>([
        { id: 1, sku_code: 'SKU001', sku_name: '苹果手机', stock: 100 },
        { id: 2, sku_code: 'SKU002', sku_name: '华为手机', stock: 50 },
        { id: 3, sku_code: 'SKU003', sku_name: '小米手机', stock: 0 },
        { id: 4, sku_code: 'SKU004', sku_name: '三星手机', stock: 30 },
    ]);

    // 搜索关键词
    const [keyword, setKeyword] = useState('');

    // 表格列配置
    const columns: TableColumnsType<Sku> = [
        {
            title: 'SKU 编码',
            dataIndex: 'sku_code',
            key: 'sku_code',
        },
        {
            title: 'SKU 名称',
            dataIndex: 'sku_name',
            key: 'sku_name',
        },
        {
            title: '库存数量',
            dataIndex: 'stock',
            key: 'stock',
        },
        {
            title: '库存状态',
            key: 'status',
            render: (_, record) => (
                record.stock > 0
                    ? <Tag color="success">有库存</Tag>
                    : <Tag color="error">缺货</Tag>
            ),
        },
    ];

    // 根据关键词筛选数据
    const resultList = skuList.filter((sku) =>
        sku.sku_code.toLowerCase().includes(keyword.toLowerCase())
    );

    return (
        <div>
            <h2>SKU 管理</h2>

            <Space style={{ marginBottom: 16 }}>
                <Input
                    placeholder="请输入 SKU 编码"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    allowClear
                    style={{ width: 240 }}
                />

                <Button onClick={() => setKeyword('')}>
                    重置
                </Button>
            </Space>

            <Table<Sku>
                rowKey="id"
                columns={columns}
                dataSource={resultList}
                pagination={{ pageSize: 10 }}
            />
        </div>
    );
}

export default Sku;