import { Link, Outlet } from 'react-router';

function AdminLayout() {
    return (
        <div className="admin-layout">
            {/* 左侧菜单 */}
            <aside className="sidebar">
                <h2>WMS 系统</h2>

                <nav>
                    <Link to="/">首页</Link>
                    <Link to="/sku">SKU 管理</Link>
                    <Link to="/warehouse">仓库管理</Link>
                </nav>
            </aside>

            {/* 右侧区域 */}
            <div className="main-container">
                <header className="header">
                    仓库管理系统
                </header>

                <main className="content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;