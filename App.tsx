import React from 'react';
import { NavigationDock } from './components/NavigationDock';
import { Home, Search, Bell, User, Mail, Star } from 'lucide-react';
import { NavIconData } from './types';

const INITIAL_ICONS: NavIconData[] = [
  { id: '1', icon: <Home size={20} color="#333" />, label: 'Home', color: '#E0E7FF' },
  { id: '2', icon: <Search size={20} color="#333" />, label: 'Search', color: '#F3E8FF' },
  { id: '3', icon: <Bell size={20} color="#333" />, label: 'Notifications', color: '#DCFCE7' },
  { id: '4', icon: <Mail size={20} color="#333" />, label: 'Messages', color: '#FEF9C3' },
  { id: '5', icon: <User size={20} color="#333" />, label: 'Profile', color: '#FEE2E2' },
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Background Content to show overlay effect */}
      <div className="absolute inset-0 p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pointer-events-none opacity-40">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="bg-white p-6 shadow-md border border-gray-200 h-64 flex flex-col gap-4">
            <div className="h-4 bg-gray-200 w-1/3"></div>
            <div className="h-32 bg-gray-100 w-full"></div>
            <div className="h-4 bg-gray-200 w-2/3"></div>
            <div className="h-4 bg-gray-200 w-1/2"></div>
          </div>
        ))}
      </div>

      <div className="absolute top-10 left-10 max-w-md pointer-events-auto">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">Floating Dock Demo</h1>
        <p className="mb-4 text-gray-600">
          This demo showcases the floating navigation dock. 
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 bg-white/80 p-4 rounded border border-gray-300 backdrop-blur-sm">
            <li><strong>Single Tap (Top Icon):</strong> Expand/Collapse</li>
            <li><strong>Double Tap (Top Icon):</strong> Rotate Orientation</li>
            <li><strong>Double Tap (Grey Button):</strong> Wake Up (Opacity 100%)</li>
            <li><strong>Hold 2s (Grey Button):</strong> Enter Edit Mode</li>
            <li><strong>Edit Mode:</strong> Drag icons, Scale slider</li>
        </ul>
      </div>

      <NavigationDock initialIcons={INITIAL_ICONS} />
    </div>
  );
};

export default App;
