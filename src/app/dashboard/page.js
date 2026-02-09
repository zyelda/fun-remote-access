"use client";
import { useEffect, useState } from "react";
import Pusher from "pusher-js";

export default function Dashboard() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    // Ambil history dari database dulu (Tahap 4)
    fetch("/api/get-history").then(res => res.json()).then(data => setLogs(data));

    const pusher = new Pusher("cb91ca2933dc221011d6", { cluster: "ap1" });
    const channel = pusher.subscribe("remote-access");
    
    channel.bind("update-data", (data) => {
      setLogs((prev) => [data, ...prev]);
    });

    return () => pusher.unsubscribe("remote-access");
  }, []);

  return (
    <div className="p-8 bg-black min-h-screen text-white font-sans">
      <div className="flex justify-between items-center mb-10 border-b border-gray-800 pb-5">
        <h1 className="text-3xl font-bold text-green-500 tracking-tighter">INTELLIGENCE DASHBOARD</h1>
        <div className="text-xs text-gray-500 uppercase">Live Connection: Active</div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {logs.length === 0 && <p className="col-span-full text-center py-20 text-gray-600 italic">No data captured yet...</p>}
        
        {logs.map((log, index) => (
          <div key={index} className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-green-900 transition-all shadow-2xl">
            {/* TEMPAT MELIHAT FOTO */}
            <div className="aspect-video bg-gray-800 relative group">
              {log.screenshot ? (
                <img 
                  src={log.screenshot} 
                  alt="Captured" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-700 text-xs">
                  NO IMAGE CAPTURED
                </div>
              )}
              <div className="absolute top-2 right-2 bg-black/60 px-2 py-1 rounded text-[10px] text-green-400">
                {new Date(log.timestamp).toLocaleTimeString()}
              </div>
            </div>

            {/* DATA LAINNYA */}
            <div className="p-4 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] text-gray-500 uppercase">Location</p>
                  <p className="text-sm font-mono text-blue-400">{log.location?.lat}, {log.location?.lng}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-500 uppercase">Battery</p>
                  <p className={`text-sm ${parseInt(log.battery?.level) < 20 ? 'text-red-500' : 'text-green-500'}`}>
                    {log.battery?.level}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-gray-800">
                <div>
                  <p className="text-[10px] text-gray-500 uppercase">Movement</p>
                  <p className="text-[10px] font-mono">A:{log.motion?.alpha}° B:{log.motion?.beta}°</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase">Network</p>
                  <p className="text-[10px] font-mono">{log.network?.type} - {log.network?.speed}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}