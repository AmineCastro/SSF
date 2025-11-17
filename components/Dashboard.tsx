import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { MOCK_STATS_REGION } from '../constants';
import { Filter, Download, Maximize2, MapPin, Layers, Mountain, Satellite, Map as MapIcon, Navigation, Plus, Minus, Compass, LocateFixed } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [mapLayer, setMapLayer] = useState<'standard' | 'satellite' | 'terrain'>('standard');

  // Configuration des styles de carte selon le calque - Contrastes renforcés
  const getLayerStyles = () => {
    switch (mapLayer) {
      case 'satellite':
        return {
          bg: 'bg-[#0b1221]', // Très sombre pour l'océan profond
          ocean: '#1e3a8a', // Bleu foncé profond
          land: '#3f6212', // Vert forêt sombre (texture sat)
          park: '#14532d', // Vert très sombre
          roadMain: 'rgba(255,255,255,0.4)',
          roadSec: 'rgba(255,255,255,0.15)',
          text: 'text-white font-bold drop-shadow-[0_2px_2px_rgba(0,0,0,1)]',
          markerBg: 'bg-white',
          contour: 'opacity-0',
          patternOpacity: '0.2'
        };
      case 'terrain':
        return {
          bg: 'bg-[#ecfccb]', // Fond très clair
          ocean: '#bae6fd', // Bleu clair
          land: '#fefce8', // Jaune paille (relief)
          park: '#84cc16', // Vert clair
          roadMain: '#78350f', // Marron terre
          roadSec: 'rgba(120, 53, 15, 0.4)',
          text: 'text-slate-900 font-black drop-shadow-[0_1px_0_rgba(255,255,255,1)]',
          markerBg: 'bg-slate-800',
          contour: 'opacity-40', // Contours bien visibles
          patternOpacity: '0.5'
        };
      default: // standard
        return {
          bg: 'bg-[#e2e8f0]',
          ocean: '#cbd5e1',
          land: '#ffffff',
          park: '#dcfce7',
          roadMain: '#f59e0b', // Orange type Google Maps
          roadSec: '#94a3b8',
          text: 'text-slate-800 font-bold drop-shadow-[0_1px_0_rgba(255,255,255,1)]',
          markerBg: 'bg-slate-800',
          contour: 'opacity-0',
          patternOpacity: '0.1'
        };
    }
  };

  const style = getLayerStyles();

  return (
    <div className="space-y-8 animate-fade-in pb-8">
      {/* Top Controls */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 flex flex-wrap justify-between items-center gap-4 sticky top-0 z-30">
        <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Tableau de Bord Analytique</h2>
            <p className="text-slate-500 font-medium mt-1 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              État sanitaire des forêts - Campagne 2025
            </p>
        </div>
        <div className="flex gap-3">
             <div className="relative group">
                <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-300 rounded-xl text-slate-700 font-bold text-sm hover:border-emerald-400 hover:text-emerald-700 transition-all shadow-sm hover:shadow-md">
                    <Filter size={18} strokeWidth={2.5} /> Filtres
                </button>
             </div>
             <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-300 hover:shadow-slate-400 transform hover:-translate-y-0.5">
                <Download size={18} strokeWidth={2.5} /> Exporter
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-[600px]">
        
        {/* Chart Section - Haute lisibilité */}
        <div className="bg-white rounded-[24px] p-8 shadow-xl border border-slate-100 flex flex-col relative overflow-hidden group hover:shadow-2xl transition-shadow duration-500">
           <div className="flex justify-between items-center mb-8">
                <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-3">
                    <div className="p-2.5 bg-blue-100 rounded-xl text-blue-700">
                      <BarChart size={22} />
                    </div>
                    Mortalité par Région (ha)
                </h3>
           </div>
           <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                data={MOCK_STATS_REGION}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 60, bottom: 5 }}
                >
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e2e8f0" />
                <XAxis type="number" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tick={{fontWeight: 700, fill: '#475569'}} />
                <YAxis dataKey="name" type="category" stroke="#475569" fontSize={13} tickLine={false} axisLine={false} width={110} tick={{fontWeight: 700, fill: '#1e293b'}} />
                <Tooltip 
                    cursor={{fill: '#f1f5f9', opacity: 0.8}}
                    contentStyle={{ 
                        borderRadius: '12px', 
                        border: '1px solid #e2e8f0', 
                        boxShadow: '0 10px 30px -5px rgba(0,0,0,0.15)',
                        padding: '12px 16px',
                        backgroundColor: '#ffffff',
                        color: '#0f172a',
                        fontWeight: '600'
                    }}
                />
                <Legend wrapperStyle={{ paddingTop: '24px' }} iconType="circle" />
                <Bar dataKey="value1" name="Dégâts légers" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} barSize={32} />
                <Bar dataKey="value2" name="Dégâts sévères" stackId="a" fill="#f43f5e" radius={[0, 6, 6, 0]} barSize={32} />
                </BarChart>
            </ResponsiveContainer>
           </div>
        </div>

        {/* Advanced Map Simulation Section */}
        <div className="flex flex-col h-full relative z-0">
            {/* Map Container with Apple Maps / Google Maps vibe */}
            <div className={`flex-1 rounded-[24px] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.2)] border-4 border-white relative overflow-hidden transition-all duration-700 ${style.bg} group isolate`}>
                
                {/* --- Dynamic Vector Map Content --- */}
                <div className="absolute inset-0 w-full h-full pointer-events-none z-0 transform transition-transform duration-700 ease-in-out">
                    {/* Background Color Block */}
                    <div className="absolute inset-0 w-full h-full" style={{backgroundColor: mapLayer === 'satellite' ? '#0f172a' : style.bg}}></div>

                    {/* Simulated SVG Map */}
                    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 800 600">
                        <defs>
                            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                              <feDropShadow dx="2" dy="2" stdDeviation="3" floodOpacity="0.1"/>
                            </filter>
                            <pattern id="forestPattern" width="20" height="20" patternUnits="userSpaceOnUse">
                                <circle cx="4" cy="4" r="2" fill={style.park} opacity={style.patternOpacity} />
                                <circle cx="14" cy="14" r="1.5" fill={style.park} opacity={style.patternOpacity} />
                            </pattern>
                        </defs>

                        {/* Landmass Shape */}
                        <path d="M-50,650 L-50,-50 L850,-50 L850,650 L600,650 C500,500 700,300 400,200 C200,100 100,400 -50,650 Z" fill={style.land} />
                        
                        {/* Ocean shape */}
                        <path d="M850,650 L600,650 C500,500 700,300 400,200 C200,100 100,400 -50,650 L850,650 Z" fill={style.ocean} opacity={mapLayer === 'standard' ? 0.5 : 1} />

                        {/* Contours for Relief Mode */}
                        <g className={`transition-opacity duration-500 ${style.contour}`}>
                           <path d="M-20,620 C80,380 180,80 380,180 C680,280 480,480 580,620" fill="none" stroke="#a16207" strokeWidth="1.5" strokeDasharray="4 4" />
                           <path d="M-10,640 C90,400 190,100 390,200 C690,300 490,500 590,640" fill="none" stroke="#a16207" strokeWidth="1.5" strokeDasharray="4 4" />
                        </g>

                        {/* Green Areas (Forests) with Pattern */}
                        <path d="M50,500 Q150,300 250,400 T450,350 T600,500" fill="url(#forestPattern)" />
                        <path d="M50,500 Q150,300 250,400 T450,350 T600,500" fill={style.park} opacity="0.5" style={{filter: mapLayer === 'standard' ? 'url(#shadow)' : 'none'}} />
                        
                        {/* Roads Network */}
                        {/* Secondary Roads */}
                        <g stroke={style.roadSec} strokeWidth="1.5" fill="none">
                           <path d="M50,50 L750,550" />
                           <path d="M100,600 L600,100" />
                           <path d="M300,50 L300,550" />
                        </g>
                        
                        {/* Main Highways */}
                        {mapLayer === 'standard' && (
                           <g stroke="#fbbf24" strokeWidth="6" fill="none" opacity="0.8">
                              <path d="M-50,450 Q300,400 500,200 T850,100" />
                           </g>
                        )}
                        <g stroke={style.roadMain} strokeWidth={mapLayer === 'satellite' ? 1 : 3} fill="none">
                           <path d="M-50,450 Q300,400 500,200 T850,100" />
                        </g>

                    </svg>
                </div>

                {/* --- UI Controls (Glassmorphism High Contrast) --- */}
                
                {/* Top Right Controls: Compass */}
                <div className="absolute top-5 right-5 z-20 flex flex-col gap-3">
                    <div className="bg-white p-2.5 rounded-full shadow-xl border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer">
                        <Compass size={24} className="animate-[spin_10s_linear_infinite]" />
                    </div>
                </div>

                {/* Bottom Right Controls: Zoom & Location */}
                <div className="absolute bottom-8 right-5 z-20 flex flex-col gap-3">
                    <button className="w-11 h-11 bg-white rounded-xl shadow-xl border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors active:scale-95">
                        <LocateFixed size={22} />
                    </button>
                    <div className="flex flex-col bg-white rounded-xl shadow-xl border border-slate-200 divide-y divide-slate-200 overflow-hidden">
                        <button className="w-11 h-11 flex items-center justify-center text-slate-700 hover:bg-slate-50 hover:text-emerald-600 active:bg-slate-100 transition-colors">
                            <Plus size={22} />
                        </button>
                        <button className="w-11 h-11 flex items-center justify-center text-slate-700 hover:bg-slate-50 hover:text-emerald-600 active:bg-slate-100 transition-colors">
                            <Minus size={22} />
                        </button>
                    </div>
                </div>

                {/* Top Left: Legend Pill */}
                <div className="absolute top-5 left-5 z-10 bg-white pl-3 pr-5 py-2.5 rounded-full shadow-xl border border-slate-200 flex items-center gap-3">
                    <div className="bg-slate-800 p-1.5 rounded-full text-white">
                        <Layers size={16} />
                    </div>
                    <div className="flex gap-4 text-[11px] font-bold uppercase tracking-wider text-slate-700">
                        <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]"></span>
                            Attaque
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                            Alerte
                        </div>
                    </div>
                </div>

                {/* Bottom Center: Layer Switcher (Google Maps Style) */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 bg-white p-1.5 rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.15)] border border-slate-200 flex gap-1">
                    {[
                        { id: 'standard', icon: MapIcon, label: 'Plan' },
                        { id: 'satellite', icon: Satellite, label: 'Satellite' },
                        { id: 'terrain', icon: Mountain, label: 'Relief' }
                    ].map((layer) => (
                        <button 
                            key={layer.id}
                            onClick={() => setMapLayer(layer.id as any)}
                            className={`
                                relative flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 overflow-hidden
                                ${mapLayer === layer.id 
                                    ? 'bg-slate-800 text-white shadow-md ring-1 ring-black/5' 
                                    : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
                                }
                            `}
                        >
                            <layer.icon size={16} />
                            <span className="text-xs font-bold">{layer.label}</span>
                        </button>
                    ))}
                </div>
                
                {/* Scale Bar */}
                <div className="absolute bottom-8 left-5 z-10 bg-white/80 backdrop-blur px-2 py-1 rounded border border-slate-300 text-[10px] font-bold text-slate-800 shadow-sm">
                    <div className="flex items-center gap-1">
                        <span className="h-2 w-px bg-slate-800"></span>
                        <span className="h-px w-10 bg-slate-800"></span>
                        <span className="h-2 w-px bg-slate-800"></span>
                        <span>50 km</span>
                    </div>
                </div>

                {/* --- Markers / POIs --- */}
                <div className="absolute inset-0 pointer-events-none">
                    {/* Marker 1: Rabat */}
                    <div className="absolute top-[35%] left-[20%] pointer-events-auto hover:z-50 group transition-all duration-500 cursor-pointer">
                        <div className="relative flex flex-col items-center">
                             {/* Tooltip on Hover */}
                             <div className="absolute -top-14 bg-white px-4 py-2 rounded-lg shadow-xl border border-slate-200 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 duration-200 min-w-[120px] text-center z-50 pointer-events-none">
                                <div className="text-xs font-extrabold text-slate-900">Rabat-Salé</div>
                                <div className="text-[10px] font-bold text-rose-600 mt-0.5">Processionnaire +</div>
                                <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45 border-b border-r border-slate-200"></div>
                             </div>

                             {/* Pin */}
                             <div className="relative">
                                <div className="w-5 h-5 bg-rose-600 rounded-full border-[3px] border-white shadow-lg z-10 relative hover:scale-125 transition-transform"></div>
                                <div className="w-12 h-12 bg-rose-500/40 rounded-full absolute -top-3.5 -left-3.5 animate-ping"></div>
                             </div>
                             
                             {/* Label */}
                             <div className={`mt-1.5 text-[11px] font-bold px-2 py-0.5 rounded shadow-sm backdrop-blur-sm ${style.text} ${mapLayer === 'satellite' ? 'bg-black/50' : 'bg-white/70 text-slate-900'}`}>
                                Rabat
                             </div>
                        </div>
                    </div>

                    {/* Marker 2: Tanger */}
                    <div className="absolute top-[15%] left-[55%] pointer-events-auto hover:z-50 group cursor-pointer">
                         <div className="relative flex flex-col items-center">
                             <div className="w-4 h-4 bg-emerald-600 rounded-full border-[2px] border-white shadow-md z-10 hover:scale-125 transition-transform"></div>
                             <div className={`mt-1 text-[11px] font-bold px-1.5 rounded ${style.text} ${mapLayer === 'satellite' ? 'bg-black/50' : 'bg-white/70 text-slate-900'}`}>Tanger</div>
                         </div>
                    </div>
                </div>

            </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;