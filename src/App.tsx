import { useState, useEffect } from 'react'; 
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';


interface ClientData {
  id: number;
  name: string;
  usage: number;
  limit: number;
  status: string;
}

const MOCK_DATA: ClientData[] = [
  { id: 1, name: "Shopify-App-1", usage: 850, limit: 1000, status: "Warning" },
  { id: 2, name: "Mobile-App-iOS", usage: 300, limit: 1000, status: "Healthy" },
  { id: 3, name: "Analytics-Tool", usage: 980, limit: 1000, status: "Critical" },
];

function App() {
  
  const [data, setData] = useState<ClientData[]>([]);

  useEffect(() => {
    setData(MOCK_DATA);
  }, []);

  return (
    <div style={{ padding: '40px', backgroundColor: '#f5f7fb', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <h1 style={{ color: '#1a3353' }}>Nexus | API Usage Monitoring</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
      
        <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <h3 style={{ marginTop: 0 }}>Clients Actifs</h3>
          {data.map(client => (
            <div key={client.id} style={{ marginBottom: '15px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
              <p style={{ margin: '5px 0' }}><strong>{client.name}</strong> - {client.usage} / {client.limit} requêtes</p>
              <span style={{ 
                color: client.status === 'Critical' ? '#d32f2f' : (client.status === 'Warning' ? '#f57c00' : '#388e3c'),
                fontWeight: 'bold'
              }}>
                ● {client.status}
              </span>
            </div>
          ))}
        </div>

        
        <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <h3 style={{ marginTop: 0 }}>Visualisation du Quota</h3>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis dataKey="name" stroke="#888" fontSize={12} />
                <YAxis stroke="#888" fontSize={12} />
                <Tooltip />
                <Bar dataKey="usage" fill="#8884d8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;