import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  Settings, 
  LogOut, 
  Search, 
  Bell, 
  MoreVertical, 
  TrendingUp, 
  DollarSign,
  Activity,
  Shield,
  Facebook,
  Mail,
  Lock,
  ArrowRight,
  Menu,
  X,
  CheckCircle
} from 'lucide-react';

// --- Components ---

const Button = ({ children, variant = 'primary', className = '', onClick, icon: Icon }) => {
  const baseStyle = "flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500 shadow-md hover:shadow-lg",
    secondary: "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-gray-500",
    outline: "bg-transparent text-indigo-600 border border-indigo-600 hover:bg-indigo-50 focus:ring-indigo-500",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900",
    danger: "bg-red-50 text-red-600 hover:bg-red-100 focus:ring-red-500"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} onClick={onClick}>
      {Icon && <Icon className="w-5 h-5 mr-2" />}
      {children}
    </button>
  );
};

const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-gray-100 ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, type = 'success' }) => {
  const types = {
    success: "bg-green-100 text-green-800",
    warning: "bg-yellow-100 text-yellow-800",
    error: "bg-red-100 text-red-800",
    info: "bg-blue-100 text-blue-800"
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${types[type]}`}>
      {children}
    </span>
  );
};

// --- Views ---

const LoginView = ({ onLogin }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSocialLogin = (provider) => {
    setIsLoading(true);
    // Simulate API delay
    setTimeout(() => {
      onLogin(provider);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="mx-auto h-12 w-12 bg-indigo-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-indigo-200">
            <LayoutDashboard className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900">Welcome back</h2>
          <p className="mt-2 text-gray-600">Manage your entire SaaS empire from one place.</p>
        </div>

        <Card className="p-8">
          <div className="space-y-4">
            <button 
              onClick={() => handleSocialLogin('google')}
              className="w-full flex items-center justify-center px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <svg className="h-5 w-5 mr-3" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>

            <button 
              onClick={() => handleSocialLogin('facebook')}
              className="w-full flex items-center justify-center px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Facebook className="h-5 w-5 mr-3 text-blue-600" />
              Continue with Facebook
            </button>
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or continue with email</span>
            </div>
          </div>

          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleSocialLogin('email'); }}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input type="email" className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="you@example.com" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input type="password" className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="••••••••" />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input id="remember-me" type="checkbox" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">Remember me</label>
              </div>
              <div className="text-sm">
                <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">Forgot password?</a>
              </div>
            </div>

            <Button className="w-full" disabled={isLoading}>
              {isLoading ? (
                <span className="flex items-center">
                   <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Signing in...
                </span>
              ) : (
                <span className="flex items-center">
                  Sign in <ArrowRight className="ml-2 h-4 w-4" />
                </span>
              )}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon: Icon, text, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center px-4 py-3 text-sm font-medium transition-colors ${
      active 
        ? 'bg-indigo-50 text-indigo-600 border-r-4 border-indigo-600' 
        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
    }`}
  >
    <Icon className={`mr-3 h-5 w-5 ${active ? 'text-indigo-600' : 'text-gray-400'}`} />
    {text}
  </button>
);

const DashboardLayout = ({ children, activeTab, setActiveTab, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar - Desktop */}
      <div className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 fixed h-full z-10">
        <div className="flex items-center h-16 px-6 border-b border-gray-200">
          <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center mr-3">
            <LayoutDashboard className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold text-gray-900">Nexus AI</span>
        </div>
        <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
          <nav className="flex-1 space-y-1">
            <SidebarItem icon={LayoutDashboard} text="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
            <SidebarItem icon={Users} text="Users" active={activeTab === 'users'} onClick={() => setActiveTab('users')} />
            <SidebarItem icon={CreditCard} text="Payments" active={activeTab === 'payments'} onClick={() => setActiveTab('payments')} />
            <SidebarItem icon={Activity} text="Analytics" active={activeTab === 'analytics'} onClick={() => setActiveTab('analytics')} />
            <div className="pt-8 mt-8 border-t border-gray-100">
              <span className="px-6 text-xs font-semibold text-gray-400 uppercase tracking-wider">Settings</span>
              <div className="mt-2 space-y-1">
                <SidebarItem icon={Shield} text="Admin Roles" active={activeTab === 'roles'} onClick={() => setActiveTab('roles')} />
                <SidebarItem icon={Settings} text="Configuration" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
              </div>
            </div>
          </nav>
        </div>
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center mb-4">
            <img className="h-9 w-9 rounded-full bg-gray-300" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Admin" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900">Admin User</p>
              <p className="text-xs text-gray-500">admin@nexus.ai</p>
            </div>
          </div>
          <Button variant="ghost" className="w-full justify-start text-red-600 hover:bg-red-50 hover:text-red-700" onClick={onLogout} icon={LogOut}>
            Sign out
          </Button>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full bg-white border-b border-gray-200 z-20 h-16 flex items-center justify-between px-4">
        <div className="flex items-center">
          <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center mr-3">
            <LayoutDashboard className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold text-gray-900">Nexus AI</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-gray-600">
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-gray-600 bg-opacity-75 z-30" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="absolute top-0 right-0 w-64 h-full bg-white shadow-xl p-4 flex flex-col" onClick={e => e.stopPropagation()}>
             <nav className="space-y-2 mt-16">
                <SidebarItem icon={LayoutDashboard} text="Dashboard" active={activeTab === 'dashboard'} onClick={() => {setActiveTab('dashboard'); setIsMobileMenuOpen(false)}} />
                <SidebarItem icon={Users} text="Users" active={activeTab === 'users'} onClick={() => {setActiveTab('users'); setIsMobileMenuOpen(false)}} />
                <SidebarItem icon={CreditCard} text="Payments" active={activeTab === 'payments'} onClick={() => {setActiveTab('payments'); setIsMobileMenuOpen(false)}} />
                <div className="pt-4 border-t">
                  <Button variant="ghost" className="w-full justify-start text-red-600" onClick={onLogout} icon={LogOut}>
                    Sign out
                  </Button>
                </div>
             </nav>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 md:pl-64 pt-16 md:pt-0">
        <header className="bg-white shadow-sm h-16 flex items-center justify-between px-8">
          <h1 className="text-xl font-bold text-gray-900 capitalize">{activeTab}</h1>
          <div className="flex items-center space-x-4">
            <div className="relative hidden sm:block">
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-indigo-500 focus:border-indigo-500 w-64"
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            </div>
            <button className="relative p-2 text-gray-400 hover:text-gray-500">
              <Bell className="h-6 w-6" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full ring-2 ring-white"></span>
            </button>
          </div>
        </header>

        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

// --- Sub-pages ---

const StatCard = ({ title, value, change, trend, icon: Icon, color }) => (
  <Card className="p-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
      </div>
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
    </div>
    <div className="mt-4 flex items-center">
      <span className={`text-sm font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-600'} flex items-center`}>
        {trend === 'up' ? '↑' : '↓'} {change}
      </span>
      <span className="text-sm text-gray-500 ml-2">vs last month</span>
    </div>
  </Card>
);

const DashboardHome = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard 
        title="Total Revenue" 
        value="$54,239" 
        change="12%" 
        trend="up" 
        icon={DollarSign} 
        color="bg-indigo-600" 
      />
      <StatCard 
        title="Active Users" 
        value="2,431" 
        change="8%" 
        trend="up" 
        icon={Users} 
        color="bg-blue-500" 
      />
      <StatCard 
        title="New Signups" 
        value="142" 
        change="3%" 
        trend="down" 
        icon={TrendingUp} 
        color="bg-emerald-500" 
      />
      <StatCard 
        title="Server Uptime" 
        value="99.9%" 
        change="0.1%" 
        trend="up" 
        icon={Activity} 
        color="bg-purple-500" 
      />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="col-span-2 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-900">Revenue Overview</h3>
          <select className="text-sm border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last year</option>
          </select>
        </div>
        <div className="h-64 flex items-end space-x-2">
          {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95].map((h, i) => (
            <div key={i} className="flex-1 bg-indigo-50 rounded-t-lg relative group">
              <div 
                className="absolute bottom-0 w-full bg-indigo-600 rounded-t-lg transition-all duration-500 group-hover:bg-indigo-500"
                style={{ height: `${h}%` }}
              ></div>
              <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded transition-opacity">
                ${h * 100}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between text-xs text-gray-500">
          <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
          <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Recent Activity</h3>
        <div className="space-y-6">
          {[
            { user: 'Sarah Wilson', action: 'upgraded to Pro', time: '2 min ago', type: 'payment' },
            { user: 'Mike Johnson', action: 'opened a ticket', time: '15 min ago', type: 'alert' },
            { user: 'Alex Brown', action: 'registered', time: '1 hour ago', type: 'user' },
            { user: 'Emily Davis', action: 'failed payment', time: '3 hours ago', type: 'error' },
          ].map((item, i) => (
            <div key={i} className="flex items-start">
              <div className={`mt-0.5 rounded-full p-1.5 flex items-center justify-center 
                ${item.type === 'payment' ? 'bg-green-100 text-green-600' : 
                  item.type === 'error' ? 'bg-red-100 text-red-600' : 
                  'bg-blue-100 text-blue-600'}`}>
                {item.type === 'payment' ? <DollarSign className="w-3 h-3" /> :
                 item.type === 'error' ? <Shield className="w-3 h-3" /> :
                 <Users className="w-3 h-3" />}
              </div>
              <div className="ml-3">
                <p className="text-sm text-gray-900 font-medium">{item.user}</p>
                <p className="text-xs text-gray-500">{item.action}</p>
              </div>
              <span className="ml-auto text-xs text-gray-400">{item.time}</span>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full mt-6 text-sm">View All History</Button>
      </Card>
    </div>
  </div>
);

const UserTable = () => (
  <Card className="overflow-hidden">
    <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
      <h3 className="text-lg font-bold text-gray-900">User Management</h3>
      <div className="flex space-x-2">
        <Button variant="secondary" className="text-sm">Filter</Button>
        <Button variant="primary" className="text-sm">Add User</Button>
      </div>
    </div>
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Plan</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {[
            { name: 'Jane Cooper', email: 'jane@example.com', status: 'Active', role: 'Admin', plan: 'Enterprise' },
            { name: 'Cody Fisher', email: 'cody@example.com', status: 'Inactive', role: 'Editor', plan: 'Basic' },
            { name: 'Esther Howard', email: 'esther@example.com', status: 'Active', role: 'User', plan: 'Pro' },
            { name: 'Jenny Wilson', email: 'jenny@example.com', status: 'Active', role: 'User', plan: 'Basic' },
            { name: 'Guy Hawkins', email: 'guy@example.com', status: 'Pending', role: 'User', plan: 'None' },
          ].map((user, i) => (
            <tr key={i} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10">
                    <img className="h-10 w-10 rounded-full bg-gray-200" src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt="" />
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900">{user.name}</div>
                    <div className="text-sm text-gray-500">{user.email}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <Badge type={user.status === 'Active' ? 'success' : user.status === 'Pending' ? 'warning' : 'error'}>
                  {user.status}
                </Badge>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.role}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.plan}</td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button className="text-indigo-600 hover:text-indigo-900"><MoreVertical className="h-5 w-5" /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-between items-center sm:px-6">
       <div className="text-sm text-gray-700">Showing <span className="font-medium">1</span> to <span className="font-medium">5</span> of <span className="font-medium">20</span> results</div>
       <div className="flex space-x-2">
         <Button variant="secondary" className="px-3 py-1 text-xs">Previous</Button>
         <Button variant="secondary" className="px-3 py-1 text-xs">Next</Button>
       </div>
    </div>
  </Card>
);

const PaymentsView = () => (
    <div className="space-y-6">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-none">
                <h4 className="text-indigo-100 font-medium">Total Balance</h4>
                <div className="text-3xl font-bold mt-2 mb-4">$12,503.00</div>
                <div className="flex justify-between items-center text-sm text-indigo-100">
                    <span>**** **** **** 4242</span>
                    <span className="bg-white/20 px-2 py-1 rounded">Active</span>
                </div>
            </Card>
            <Card className="p-6">
                 <h4 className="text-gray-500 font-medium">Pending Payouts</h4>
                 <div className="text-3xl font-bold mt-2 mb-4 text-gray-900">$1,204.55</div>
                 <Button variant="outline" className="w-full text-xs">View Schedule</Button>
            </Card>
            <Card className="p-6">
                 <h4 className="text-gray-500 font-medium">MRR (Monthly Rec.)</h4>
                 <div className="text-3xl font-bold mt-2 mb-4 text-gray-900">$8,450.00</div>
                 <div className="text-green-600 text-sm font-medium flex items-center">
                    <TrendingUp className="w-4 h-4 mr-1"/> +14% growth
                 </div>
            </Card>
         </div>

         <Card className="p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Transactions</h3>
            <div className="space-y-4">
                {[
                    {id: '#TR-8832', desc: 'Enterprise Plan - Monthly', amount: '+$299.00', date: 'Today, 10:42 AM', status: 'Success'},
                    {id: '#TR-8831', desc: 'Pro Plan - Yearly', amount: '+$490.00', date: 'Yesterday, 4:30 PM', status: 'Success'},
                    {id: '#TR-8830', desc: 'Refund: User #223', amount: '-$29.00', date: 'Oct 24, 2024', status: 'Refunded'},
                    {id: '#TR-8829', desc: 'Basic Plan - Monthly', amount: '+$29.00', date: 'Oct 24, 2024', status: 'Success'},
                ].map((t, i) => (
                    <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="flex items-center mb-2 sm:mb-0">
                            <div className={`p-2 rounded-lg ${t.status === 'Success' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}`}>
                                {t.status === 'Success' ? <CheckCircle className="w-5 h-5"/> : <ArrowRight className="w-5 h-5"/>}
                            </div>
                            <div className="ml-4">
                                <p className="font-medium text-gray-900">{t.desc}</p>
                                <p className="text-xs text-gray-500">{t.id} • {t.date}</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto mt-2 sm:mt-0">
                            <span className={`font-bold mr-4 ${t.amount.startsWith('+') ? 'text-green-600' : 'text-gray-900'}`}>{t.amount}</span>
                            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{t.status}</span>
                        </div>
                    </div>
                ))}
            </div>
         </Card>
    </div>
);

// --- App Container ---

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  // Simple animation for login transition
  const handleLogin = (provider) => {
    console.log(`Logging in via ${provider}`);
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return <LoginView onLogin={handleLogin} />;
  }

  return (
    <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab} onLogout={() => setIsLoggedIn(false)}>
      {activeTab === 'dashboard' && <DashboardHome />}
      {activeTab === 'users' && <UserTable />}
      {activeTab === 'payments' && <PaymentsView />}
      {activeTab === 'analytics' && (
        <div className="text-center py-20 text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
          <Activity className="h-12 w-12 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-medium text-gray-900">Analytics Module</h3>
          <p>Connect Google Analytics or Plausible to see data here.</p>
        </div>
      )}
      {activeTab === 'roles' && (
         <div className="text-center py-20 text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
          <Shield className="h-12 w-12 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-medium text-gray-900">RBAC Settings</h3>
          <p>Configure role-based access control policies.</p>
        </div>
      )}
      {activeTab === 'settings' && (
         <div className="text-center py-20 text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
          <Settings className="h-12 w-12 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-medium text-gray-900">Global Settings</h3>
          <p>General application configuration options.</p>
        </div>
      )}
    </DashboardLayout>
  );
};

export default App;