
import './App.css'
import { useState } from 'react';
import { useEffect } from 'react';

function App() {

  const API = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false ';

  const [coins, setCoins] = useState([]);
  const [search, setSearch] = useState("");


// dot them  method
  const fetchWitchThen = () => {
    fetch(API)
    .then((res) => res.json())
    .then((data) => {
      setCoins(data);
      console.log(`data .then`, data);
    })
    .catch ((err) => 
    console.log(`error`, err)
  )
  };

  
//async method
  const fetchWithAsync = async ()=>{
     try {

      const res = await fetch(API);
      const data =  await res.json();

      setCoins(data)
      console.log(`data async`, data)
     }

     catch(error) {
      console.log(`error`, error);
     }
  };

//useEffest for mounting
  useEffect(() => {
    fetchWithAsync();
  }, []);

//search filter 
const filteredCoins = coins.filter((coin) => coin.name.toLowerCase().includes(search.toLowerCase())
);

//sort functin
const sortByMarketCap = () => {
  const sorted = [...coins].sort((a,b) => b.market_cap - a.market_cap);
  setCoins(sorted);
}

//sorted by percentage
const sortByPercentage = ()=> {
  const sorted = [...coins].sort((a,b) => 
    b.price_change_percentage_24h - a.price_change_percentage_24h

);
setCoins(sorted);
}

  return (
   
 <div style={{ padding: 20 }}>
      <h1>Crypto Market Table</h1>

    
      <input
        type="text"
        placeholder="Search coin..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: 8, marginRight: 10 }}
      />

     
      <button onClick={sortByMarketCap}>Sort by Market Cap</button>
      <button onClick={sortByPercentage} style={{ marginLeft: 10 }}>
        Sort by % Change
      </button>

   
      <table border="1" width="100%" style={{ marginTop: 20 }}>
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>ID</th>
            <th>Symbol</th>
            <th>Price</th>
            <th>Total Volume</th>
          </tr>
        </thead>

        <tbody>
          {filteredCoins.map((coin) => (
            <tr key={coin.id}>
              <td>
                <img src={coin.image} width="30" alt="" />
              </td>
              <td>{coin.name}</td>
              <td>{coin.id}</td>
              <td>{coin.symbol.toUpperCase()}</td>
              <td>${coin.current_price}</td>
              <td>{coin.total_volume.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App
