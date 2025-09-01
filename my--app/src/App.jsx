import React, { useState, useEffect } from 'react';
import { Truck, Filter, Clock } from 'lucide-react';

const FleetTracker = () => {
  const [trucks, setTrucks] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedTruck, setSelectedTruck] = useState(null);

  // Generate mock truck data
  const generateTrucks = () => {
    const statuses = ['In Transit', 'Delivered'];
    return Array.from({ length: 6 }, (_, i) => ({
      id: `T${i + 1}`,
      driver: `Driver ${i + 1}`,
      status: statuses[Math.floor(Math.random() * 2)],
      position: {
        x: Math.random() * 80 + 10,
        y: Math.random() * 70 + 15
      },
      speed: Math.floor(Math.random() * 60) + 20,
      lastUpdate: new Date()
    }));
  };

  // Update truck positions every 10 seconds
  const updatePositions = () => {
    setTrucks(prevTrucks => 
      prevTrucks.map(truck => {
        if (truck.status === 'In Transit') {
          return {
            ...truck,
            position: {
              x: Math.max(5, Math.min(95, truck.position.x + (Math.random() - 0.5) * 5)),
              y: Math.max(5, Math.min(95, truck.position.y + (Math.random() - 0.5) * 5))
            },
            speed: Math.max(20, Math.min(80, truck.speed + (Math.random() - 0.5) * 10)),
            lastUpdate: new Date()
          };
        }
        return truck;
      })
    );
  };

  useEffect(() => {
    setTrucks(generateTrucks());
    const interval = setInterval(updatePositions, 10000);
    return () => clearInterval(interval);
  }, []);

  // Filter trucks based on status
  const filteredTrucks = statusFilter === 'all' 
    ? trucks 
    : trucks.filter(truck => truck.status.toLowerCase().includes(statusFilter));

  const getStatusColor = (status) => {
    return status === 'In Transit' ? '#3b82f6' : '#10b981';
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', margin: 0, padding: 0 }}>
      {/* Header */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '20px', 
        borderBottom: '1px solid #e5e7eb',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ 
            backgroundColor: '#3b82f6', 
            padding: '8px', 
            borderRadius: '8px' 
          }}>
            <Truck size={24} color="white" />
          </div>
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>
            Fleet Tracker
          </h1>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px', color: '#666' }}>
            <Clock size={16} />
            <span>Updates every 10s</span>
          </div>
        </div>
      </div>

      <div style={{ padding: '20px', backgroundColor: '#f9fafb', minHeight: '100vh' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '20px' }}>
          
          {/* Sidebar */}
          <div>
            {/* Filter Panel */}
            <div style={{ 
              backgroundColor: 'white', 
              padding: '20px', 
              borderRadius: '8px', 
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              marginBottom: '20px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <Filter size={20} />
                <h3 style={{ margin: 0 }}>Filter Status</h3>
              </div>
              
              {['all', 'in transit', 'delivered'].map(filter => (
                <button
                  key={filter}
                  onClick={() => setStatusFilter(filter)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    margin: '4px 0',
                    border: 'none',
                    borderRadius: '6px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    backgroundColor: statusFilter === filter ? '#dbeafe' : 'transparent',
                    color: statusFilter === filter ? '#1d4ed8' : '#374151',
                    textTransform: 'capitalize'
                  }}
                >
                  {filter} ({filter === 'all' ? trucks.length : 
                    trucks.filter(t => t.status.toLowerCase().includes(filter)).length})
                </button>
              ))}
            </div>

            {/* Fleet Summary */}
            <div style={{ 
              backgroundColor: 'white', 
              padding: '20px', 
              borderRadius: '8px', 
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)' 
            }}>
              <h3 style={{ margin: '0 0 16px 0' }}>Fleet Summary</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div style={{ textAlign: 'center', padding: '12px', backgroundColor: '#dbeafe', borderRadius: '6px' }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1d4ed8' }}>
                    {trucks.filter(t => t.status === 'In Transit').length}
                  </div>
                  <div style={{ fontSize: '12px', color: '#1d4ed8' }}>In Transit</div>
                </div>
                <div style={{ textAlign: 'center', padding: '12px', backgroundColor: '#d1fae5', borderRadius: '6px' }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#059669' }}>
                    {trucks.filter(t => t.status === 'Delivered').length}
                  </div>
                  <div style={{ fontSize: '12px', color: '#059669' }}>Delivered</div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div>
            {/* Map */}
            <div style={{ 
              backgroundColor: 'white', 
              borderRadius: '8px', 
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              marginBottom: '20px'
            }}>
              <div style={{ 
                backgroundColor: '#1f2937', 
                color: 'white', 
                padding: '16px', 
                borderRadius: '8px 8px 0 0' 
              }}>
                <h3 style={{ margin: 0 }}>Live GPS Tracking</h3>
              </div>
              
              <div style={{ 
                height: '400px', 
                background: 'linear-gradient(135deg, #dbeafe 0%, #d1fae5 100%)',
                position: 'relative',
                backgroundImage: `
                  linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
                `,
                backgroundSize: '20px 20px'
              }}>
                {/* Truck Markers */}
                {filteredTrucks.map(truck => (
                  <div
                    key={truck.id}
                    onClick={() => setSelectedTruck(truck)}
                    style={{
                      position: 'absolute',
                      left: `${truck.position.x}%`,
                      top: `${truck.position.y}%`,
                      transform: 'translate(-50%, -50%)',
                      cursor: 'pointer',
                      zIndex: selectedTruck?.id === truck.id ? 20 : 10
                    }}
                  >
                    <div style={{
                      width: '32px',
                      height: '32px',
                      backgroundColor: getStatusColor(truck.status),
                      borderRadius: '50%',
                      border: '2px solid white',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      animation: truck.status === 'In Transit' ? 'pulse 2s infinite' : 'none'
                    }}>
                      <Truck size={16} color="white" />
                    </div>

                    {/* Popup */}
                    {selectedTruck?.id === truck.id && (
                      <div style={{
                        position: 'absolute',
                        bottom: '40px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        backgroundColor: 'white',
                        padding: '12px',
                        borderRadius: '8px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                        minWidth: '150px',
                        fontSize: '14px'
                      }}>
                        <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>{truck.id}</div>
                        <div style={{ color: '#666', marginBottom: '8px' }}>{truck.driver}</div>
                        <div style={{
                          padding: '4px 8px',
                          borderRadius: '4px',
                          fontSize: '12px',
                          backgroundColor: truck.status === 'In Transit' ? '#dbeafe' : '#d1fae5',
                          color: truck.status === 'In Transit' ? '#1d4ed8' : '#059669',
                          marginBottom: '4px'
                        }}>
                          {truck.status}
                        </div>
                        <div style={{ fontSize: '12px', color: '#666' }}>
                          Speed: {truck.speed} km/h
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedTruck(null);
                          }}
                          style={{
                            position: 'absolute',
                            top: '-8px',
                            right: '-8px',
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            border: 'none',
                            backgroundColor: '#ef4444',
                            color: 'white',
                            cursor: 'pointer',
                            fontSize: '12px'
                          }}
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Truck List */}
            <div style={{ 
              backgroundColor: 'white', 
              borderRadius: '8px', 
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)' 
            }}>
              <div style={{ padding: '20px', borderBottom: '1px solid #e5e7eb' }}>
                <h3 style={{ margin: 0 }}>Fleet Status</h3>
                <p style={{ margin: '4px 0 0 0', color: '#666', fontSize: '14px' }}>
                  Showing {filteredTrucks.length} of {trucks.length} trucks
                </p>
              </div>
              
              <div style={{ padding: '20px' }}>
                {filteredTrucks.map(truck => (
                  <div
                    key={truck.id}
                    onClick={() => setSelectedTruck(truck)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '16px',
                      marginBottom: '12px',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      backgroundColor: selectedTruck?.id === truck.id ? '#f9fafb' : 'white'
                    }}
                  >
                    <div style={{
                      width: '40px',
                      height: '40px',
                      backgroundColor: '#dbeafe',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: '16px'
                    }}>
                      <Truck size={20} color="#3b82f6" />
                    </div>
                    
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>{truck.id}</div>
                      <div style={{ color: '#666', fontSize: '14px' }}>{truck.driver}</div>
                    </div>
                    
                    <div style={{
                      padding: '4px 12px',
                      borderRadius: '16px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      backgroundColor: truck.status === 'In Transit' ? '#dbeafe' : '#d1fae5',
                      color: truck.status === 'In Transit' ? '#1d4ed8' : '#059669',
                      marginRight: '16px'
                    }}>
                      {truck.status}
                    </div>
                    
                    <div style={{ fontSize: '14px', color: '#666' }}>
                      {truck.speed} km/h
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        
        button:hover {
          opacity: 0.8;
        }
        
        @media (max-width: 768px) {
          .grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default FleetTracker;