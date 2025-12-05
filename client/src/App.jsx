import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  LayoutDashboard, Users, ShoppingBag, Settings as SettingsIcon, LogOut, 
  DollarSign, Bell, Lock, Edit2, Save, X, Search, Plus, ChevronDown, CheckCircle,
  Trash2
} from 'lucide-react';

// --- Initial Data Fallbacks (Used while loading or if API fails) ---
const initialSalesData = [
  { name: 'Mon', sales: 4000, revenue: 2400 },
  { name: 'Tue', sales: 3000, revenue: 1398 },
  { name: 'Wed', sales: 2000, revenue: 9800 },
  { name: 'Thu', sales: 2780, revenue: 3908 },
  { name: 'Fri', sales: 1890, revenue: 4800 },
  { name: 'Sat', sales: 2390, revenue: 3800 },
  { name: 'Sun', sales: 3490, revenue: 4300 },
];

// --- Sub-Components ---

const Overview = ({ orders, stats }) => (
  <>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Dynamic stats fetched from Backend */}
      <StatCard title="Total Revenue" value={`$${stats?.revenue || 0}`} icon={<DollarSign className="text-green-500" />} trend="+12%" />
      <StatCard title="Active Users" value={stats?.activeUsers || 0} icon={<Users className="text-blue-500" />} trend="+5%" />
      <StatCard title="Sales" value={stats?.sales || 0} icon={<ShoppingBag className="text-purple-500" />} trend="-2%" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Revenue Overview</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={initialSalesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2} />
              <Line type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-gray-400 text-sm">
              <th className="pb-3">Customer</th>
              <th className="pb-3">Status</th>
              <th className="pb-3 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {orders.slice(0, 3).map((order) => (
              <tr key={order.id} className="text-gray-700">
                <td className="py-3">{order.customer}</td>
                <td className="py-3"><StatusBadge status={order.status} /></td>
                <td className="py-3 text-right font-medium">{order.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </>
);

const Orders = ({ orders, onAddOrder }) => (
  <div className="bg-white p-8 rounded-xl shadow-sm">
    <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
      <h2 className="text-2xl font-bold">All Orders</h2>
      <div className="flex gap-4 w-full md:w-auto">
        <div className="relative flex-1 md:flex-none">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search orders..." 
            className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500 w-full"
          />
        </div>
        <button 
          onClick={onAddOrder}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus size={18} /> New Order
        </button>
      </div>
    </div>
    
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-gray-50">
          <tr className="text-gray-500 text-sm">
            <th className="p-4">ID</th>
            <th className="p-4">Product</th>
            <th className="p-4">Customer</th>
            <th className="p-4">Status</th>
            <th className="p-4 text-right">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-gray-50 transition">
              <td className="p-4 font-medium">#{order.id}</td>
              <td className="p-4">{order.product}</td>
              <td className="p-4">{order.customer}</td>
              <td className="p-4"><StatusBadge status={order.status} /></td>
              <td className="p-4 text-right font-bold">{order.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

// --- Customer Modal Component ---
const CustomerModal = ({ isOpen, onClose, onSave }) => {
  if (!isOpen) return null;
  const [formData, setFormData] = useState({ name: '', email: '', role: 'Basic' });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-md">
        <h3 className="text-xl font-bold mb-4">Add New Customer</h3>
        <input 
          className="w-full border p-2 mb-3 rounded" 
          placeholder="Full Name" 
          value={formData.name}
          onChange={e => setFormData({...formData, name: e.target.value})}
        />
        <input 
          className="w-full border p-2 mb-3 rounded" 
          placeholder="Email Address" 
          value={formData.email}
          onChange={e => setFormData({...formData, email: e.target.value})}
        />
        <select 
          className="w-full border p-2 mb-4 rounded" 
          value={formData.role}
          onChange={e => setFormData({...formData, role: e.target.value})}
        >
          <option value="Basic">Basic</option>
          <option value="Premium">Premium</option>
          <option value="Admin">Admin</option>
        </select>
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 text-gray-600">Cancel</button>
          <button 
            onClick={() => onSave(formData)} 
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Add Customer
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Customers Component ---
const Customers = ({ customers, onAddCustomerAPI, onDeleteCustomerAPI }) => {
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Local editing logic (Visual only for now)
  const handleEditClick = (customer) => {
    setEditingId(customer.id);
    setFormData(customer);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    // In a real scenario, this would trigger a PUT request to the API
    console.log("Local save:", formData);
    setEditingId(null);
  };

  // --- API Handlers Triggers ---
  
  const handleDelete = (id) => {
    // Delegates logic to the parent component API handler
    onDeleteCustomerAPI(id);
  };

  const handleAddCustomer = (newCustomerData) => {
    // Delegates logic to the parent component API handler
    onAddCustomerAPI(newCustomerData);
    setIsModalOpen(false);
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm">
      {/* Header with Add Button */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Customer Management</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus size={18} /> Add Customer
        </button>
      </div>

      <div className="space-y-4">
        {customers.map((customer) => (
          <div key={customer.id} className="flex flex-col md:flex-row items-center justify-between p-4 border rounded-lg hover:bg-gray-50 gap-4">
            <div className="flex items-center gap-4 w-full">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl">
                {customer.name.charAt(0)}
              </div>
              {editingId === customer.id ? (
                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-2">
                  <input name="name" value={formData.name} onChange={handleChange} className="border p-2 rounded" />
                  <input name="email" value={formData.email} onChange={handleChange} className="border p-2 rounded" />
                  <select name="role" value={formData.role} onChange={handleChange} className="border p-2 rounded">
                    <option value="Basic">Basic</option>
                    <option value="Premium">Premium</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>
              ) : (
                <div className="flex-1">
                  <h4 className="font-bold text-lg">{customer.name}</h4>
                  <p className="text-gray-500 text-sm">{customer.email}</p>
                  <span className="text-xs font-semibold bg-gray-200 px-2 py-1 rounded mt-1 inline-block">{customer.role}</span>
                </div>
              )}
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-2">
              {editingId === customer.id ? (
                <>
                  <button onClick={handleSave} className="p-2 text-green-600 hover:bg-green-100 rounded-full" title="Save">
                    <Save size={20} />
                  </button>
                  <button onClick={() => setEditingId(null)} className="p-2 text-gray-500 hover:bg-gray-100 rounded-full" title="Cancel">
                    <X size={20} />
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => handleEditClick(customer)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-full" title="Edit">
                    <Edit2 size={20} />
                  </button>
                  <button onClick={() => handleDelete(customer.id)} className="p-2 text-red-500 hover:bg-red-100 rounded-full" title="Delete">
                    <Trash2 size={20} />
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Customer Modal */}
      <CustomerModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleAddCustomer} 
      />
    </div>
  );
};

const Settings = () => {
  const [saved, setSaved] = useState('');

  const handleSave = (section) => {
    setSaved(section);
    setTimeout(() => setSaved(''), 2000); // Hide message after 2s
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm max-w-2xl">
      <h2 className="text-2xl font-bold mb-6">Settings</h2>
      <div className="space-y-6">
        {/* Notifications */}
        <div className="flex items-center justify-between pb-4 border-b">
          <div className="flex items-center gap-3">
            <Bell className="text-gray-500" />
            <div>
              <p className="font-medium">Notifications</p>
              <p className="text-sm text-gray-400">Receive email updates</p>
            </div>
          </div>
          <input type="checkbox" className="toggle" defaultChecked onChange={() => handleSave('notify')} />
        </div>
        
        {/* Security */}
        <div className="flex items-center justify-between pb-4 border-b">
          <div className="flex items-center gap-3">
            <Lock className="text-gray-500" />
            <div>
              <p className="font-medium">Security</p>
              <p className="text-sm text-gray-400">Two-factor authentication</p>
            </div>
          </div>
          <button 
            onClick={() => handleSave('security')}
            className="text-blue-600 font-medium hover:underline"
          >
            {saved === 'security' ? <span className="text-green-600 flex gap-1 items-center"><CheckCircle size={16}/> Enabled</span> : 'Enable'}
          </button>
        </div>
      </div>
      {saved === 'notify' && <p className="text-green-600 text-sm mt-4 text-center">Preference saved!</p>}
    </div>
  );
};

// --- Order Modal Component ---
const OrderModal = ({ isOpen, onClose, onSave }) => {
  if (!isOpen) return null;
  const [formData, setFormData] = useState({ product: '', customer: '', amount: '' });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-md">
        <h3 className="text-xl font-bold mb-4">Create New Order</h3>
        <input 
          className="w-full border p-2 mb-3 rounded" 
          placeholder="Product Name" 
          onChange={e => setFormData({...formData, product: e.target.value})}
        />
        <input 
          className="w-full border p-2 mb-3 rounded" 
          placeholder="Customer Name" 
          onChange={e => setFormData({...formData, customer: e.target.value})}
        />
        <input 
          className="w-full border p-2 mb-4 rounded" 
          placeholder="Amount (e.g., $150.00)" 
          onChange={e => setFormData({...formData, amount: e.target.value})}
        />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 text-gray-600">Cancel</button>
          <button 
            onClick={() => onSave(formData)} 
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

const App = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  
  // Data States (Fetch from API)
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({ revenue: 0, activeUsers: 0, sales: 0 });
  const [loading, setLoading] = useState(true);

  // UI States
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  // --- API FETCHING ---
  const fetchData = async () => {
    try {
      // Fetch all data in parallel
      const [customersRes, ordersRes, statsRes] = await Promise.all([
        fetch('http://localhost:5000/api/customers'),
        fetch('http://localhost:5000/api/orders'),
        fetch('http://localhost:5000/api/dashboard/stats')
      ]);

      const customersData = await customersRes.json();
      const ordersData = await ordersRes.json();
      const statsData = await statsRes.json();

      setCustomers(customersData);
      setOrders(ordersData);
      setStats(statsData); // Updates the Overview counters
      setLoading(false);
    } catch (error) {
      console.error("Error connecting to backend:", error);
      setLoading(false);
    }
  };

  // Load data on component mount
  useEffect(() => {
    fetchData();
  }, []);

  // --- API HANDLERS ---

  const handleCreateOrder = async (newOrderData) => {
    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newOrderData)
      });
      
      if (response.ok) {
        fetchData(); // Refresh all data
        setIsOrderModalOpen(false);
      }
    } catch (error) {
      console.error("Error creating order:", error);
    }
  };

  const handleAddCustomer = async (newCustomerData) => {
    try {
      const response = await fetch('http://localhost:5000/api/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCustomerData)
      });

      if (response.ok) {
        fetchData(); // Refresh data so Overview updates count immediately
      }
    } catch (error) {
      console.error("Error adding customer:", error);
    }
  };

  const handleDeleteCustomerAPI = async (id) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      try {
        await fetch(`http://localhost:5000/api/customers/${id}`, { method: 'DELETE' });
        fetchData(); // Refresh data
      } catch (error) {
        console.error("Error deleting customer:", error);
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token'); 
    window.location.reload();
  };

  if (loading) return <div className="flex h-screen items-center justify-center">Loading Dashboard...</div>;

  return (
    <div className="flex h-screen bg-gray-100 text-gray-800 font-sans">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md hidden md:flex flex-col">
        <div className="p-6 text-2xl font-bold text-blue-600 flex items-center gap-2">
          <LayoutDashboard /> AdminDash
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <NavItem icon={<LayoutDashboard size={20} />} text="Overview" active={activeTab === 'Overview'} onClick={() => setActiveTab('Overview')} />
          <NavItem icon={<Users size={20} />} text="Customers" active={activeTab === 'Customers'} onClick={() => setActiveTab('Customers')} />
          <NavItem icon={<ShoppingBag size={20} />} text="Orders" active={activeTab === 'Orders'} onClick={() => setActiveTab('Orders')} />
          <NavItem icon={<SettingsIcon size={20} />} text="Settings" active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} />
        </nav>
        <div className="p-4 border-t">
          <button onClick={handleLogout} className="flex items-center gap-3 text-red-500 hover:bg-red-50 px-4 py-2 w-full rounded-md transition">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8 relative">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{activeTab}</h1>
            <p className="text-gray-500">Welcome back, Vecelic</p>
          </div>
          
          {/* Profile Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 bg-white p-2 rounded-full shadow-sm hover:bg-gray-50 border"
            >
              <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-sm">BV</div>
              <ChevronDown size={16} className="text-gray-500"/>
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-2 z-10">
                <div className="px-4 py-2 border-b">
                  <p className="font-bold text-sm">Bruno Vecelic</p>
                  <p className="text-xs text-gray-500">Admin</p>
                </div>
                <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50" onClick={() => setActiveTab('Settings')}>Settings</button>
                <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50" onClick={handleLogout}>Sign out</button>
              </div>
            )}
          </div>
        </header>

        {/* Content Tabs */}
        {activeTab === 'Overview' && (
          <Overview orders={orders} stats={stats} /> 
        )}

        {activeTab === 'Customers' && (
          <Customers 
            customers={customers} 
            onAddCustomerAPI={handleAddCustomer} 
            onDeleteCustomerAPI={handleDeleteCustomerAPI} 
          />
        )}

        {activeTab === 'Orders' && <Orders orders={orders} onAddOrder={() => setIsOrderModalOpen(true)} />}
        {activeTab === 'Settings' && <Settings />}

        <OrderModal 
          isOpen={isOrderModalOpen} 
          onClose={() => setIsOrderModalOpen(false)} 
          onSave={handleCreateOrder}
        />
      </main>
    </div>
  );
};

// --- Helpers ---
const NavItem = ({ icon, text, active, onClick }) => (
  <div onClick={onClick} className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition ${active ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}>
    {icon} <span>{text}</span>
  </div>
);

const StatCard = ({ title, value, icon, trend }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm flex justify-between items-start">
    <div><p className="text-gray-500 text-sm mb-1">{title}</p><h2 className="text-3xl font-bold text-gray-800">{value}</h2><span className={`text-sm font-medium ${trend.includes('+') ? 'text-green-500' : 'text-red-500'}`}>{trend} vs last month</span></div>
    <div className="p-3 bg-gray-50 rounded-lg">{icon}</div>
  </div>
);

const StatusBadge = ({ status }) => {
  const styles = { Completed: 'bg-green-100 text-green-700', Pending: 'bg-yellow-100 text-yellow-700', Failed: 'bg-red-100 text-red-700' };
  return <span className={`px-2 py-1 rounded-full text-xs font-bold ${styles[status]}`}>{status}</span>;
};

export default App;