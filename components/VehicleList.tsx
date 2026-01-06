
import React from 'react';
import { Vehicle, User, UserRole } from '../types';

interface VehicleListProps {
  vehicles: Vehicle[];
  onUpdateVehicle: (vehicle: Vehicle) => void;
  currentUser: User;
}

const VehicleList: React.FC<VehicleListProps> = ({ vehicles, onUpdateVehicle, currentUser }) => {
  const toggleStatus = (vehicle: Vehicle) => {
    // Toggle between available and maintenance
    // Note: 'busy' status usually comes from active schedules, but manual override allows setting maintenance
    const newStatus = vehicle.status === 'maintenance' ? 'available' : 'maintenance';
    onUpdateVehicle({ ...vehicle, status: newStatus });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'available':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">可預約</span>;
      case 'maintenance':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700">維修中</span>;
      case 'busy':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-700">出勤中</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">未知</span>;
    }
  };

  const getVehicleIcon = (type: string) => {
    const t = type.toLowerCase();
    if (t.includes('van') || t.includes('truck')) return 'fa-truck';
    if (t.includes('suv')) return 'fa-shuttle-van'; // FontAwesome generic car/van
    return 'fa-car';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">車輛管理</h2>
          <p className="text-slate-500 mt-1">管理公司車隊狀態與詳細資訊</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm text-sm text-slate-600">
          總車輛數: <span className="font-bold text-indigo-600 ml-1">{vehicles.length}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vehicles.map(vehicle => (
          <div key={vehicle.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition group">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 text-xl">
                <i className={`fas ${getVehicleIcon(vehicle.type)}`}></i>
              </div>
              {getStatusBadge(vehicle.status)}
            </div>

            <h3 className="text-lg font-bold text-slate-800 mb-1">{vehicle.name}</h3>
            <div className="flex items-center text-slate-500 text-sm mb-4 bg-slate-50 inline-block px-2 py-1 rounded-md">
              <span className="font-mono">{vehicle.plateNumber}</span>
            </div>

            <div className="space-y-2 text-sm text-slate-600 mb-6">
              <div className="flex items-center justify-between">
                <span>車型類別</span>
                <span className="font-medium">{vehicle.type}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>狀態更新</span>
                <span className="text-xs text-slate-400">系統自動/手動</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              {currentUser.role === UserRole.ADMIN ? (
                 <button 
                 onClick={() => toggleStatus(vehicle)}
                 className={`text-sm font-medium px-4 py-2 rounded-lg transition flex items-center space-x-2 ${
                   vehicle.status === 'maintenance' 
                     ? 'bg-green-50 text-green-700 hover:bg-green-100' 
                     : 'bg-slate-50 text-slate-600 hover:bg-red-50 hover:text-red-600'
                 }`}
               >
                 {vehicle.status === 'maintenance' ? (
                   <>
                     <i className="fas fa-check-circle"></i>
                     <span>完成維修</span>
                   </>
                 ) : (
                   <>
                     <i className="fas fa-wrench"></i>
                     <span>設為維修</span>
                   </>
                 )}
               </button>
              ) : (
                <span className="text-xs text-slate-400 italic">僅管理員可更動狀態</span>
              )}
             
              <button className="text-slate-300 hover:text-indigo-600 transition">
                <i className="fas fa-ellipsis-h"></i>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VehicleList;
