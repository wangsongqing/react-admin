import { BrowserRouter, Routes, Route } from 'react-router';

import Home from './pages/Home';
import Sku from './pages/Sku';
import Warehouse from './pages/Warehouse';
import AdminLayout from './layouts/AdminLayout';
import './App.css'

function App() {
	return (
		<BrowserRouter>
                <Routes>
                    <Route path="/" element={<AdminLayout />}>
                    	<Route index element={<Home />} />
                    	<Route path="sku" element={<Sku />} />
                    	<Route path="warehouse" element={<Warehouse />} />
                    	<Route path="*" element={<h2>404 页面不存在</h2>} />
                	</Route>
                </Routes>
        </BrowserRouter>
	);
}

export default App