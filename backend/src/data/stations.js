/**
 * Static Indian Railway Stations Dataset
 * Source: Official Indian Railways station codes
 */

export const stations = [
  // Metro Cities
  { code: 'NDLS', name: 'New Delhi', zone: 'NR', state: 'Delhi', division: 'Delhi', platforms: 16, type: 'junction' },
  { code: 'DEE', name: 'Delhi Sarai Rohilla', zone: 'NR', state: 'Delhi', division: 'Delhi', platforms: 8, type: 'terminal' },
  { code: 'DLI', name: 'Old Delhi Junction', zone: 'NR', state: 'Delhi', division: 'Delhi', platforms: 14, type: 'junction' },
  { code: 'NZM', name: 'Hazrat Nizamuddin', zone: 'NR', state: 'Delhi', division: 'Delhi', platforms: 7, type: 'junction' },
  { code: 'ANVT', name: 'Anand Vihar Terminal', zone: 'NR', state: 'Delhi', division: 'Delhi', platforms: 7, type: 'terminal' },
  
  { code: 'BCT', name: 'Mumbai Central', zone: 'WR', state: 'Maharashtra', division: 'Mumbai', platforms: 8, type: 'terminal' },
  { code: 'CSMT', name: 'Chhatrapati Shivaji Maharaj Terminus', zone: 'CR', state: 'Maharashtra', division: 'Mumbai', platforms: 18, type: 'terminal' },
  { code: 'LTT', name: 'Lokmanya Tilak Terminus', zone: 'CR', state: 'Maharashtra', division: 'Mumbai', platforms: 9, type: 'terminal' },
  { code: 'BVI', name: 'Borivali', zone: 'WR', state: 'Maharashtra', division: 'Mumbai', platforms: 8, type: 'junction' },
  { code: 'BDTS', name: 'Bandra Terminus', zone: 'WR', state: 'Maharashtra', division: 'Mumbai', platforms: 5, type: 'terminal' },
  
  { code: 'HWH', name: 'Howrah Junction', zone: 'ER', state: 'West Bengal', division: 'Howrah', platforms: 23, type: 'terminal' },
  { code: 'SDAH', name: 'Sealdah', zone: 'ER', state: 'West Bengal', division: 'Sealdah', platforms: 20, type: 'terminal' },
  { code: 'KOAA', name: 'Kolkata', zone: 'ER', state: 'West Bengal', division: 'Howrah', platforms: 6, type: 'terminal' },
  
  { code: 'MAS', name: 'Chennai Central', zone: 'SR', state: 'Tamil Nadu', division: 'Chennai', platforms: 17, type: 'terminal' },
  { code: 'MS', name: 'Chennai Egmore', zone: 'SR', state: 'Tamil Nadu', division: 'Chennai', platforms: 11, type: 'terminal' },
  
  { code: 'SBC', name: 'KSR Bengaluru City Junction', zone: 'SWR', state: 'Karnataka', division: 'Bangalore', platforms: 10, type: 'junction' },
  { code: 'YPR', name: 'Yesvantpur Junction', zone: 'SWR', state: 'Karnataka', division: 'Bangalore', platforms: 6, type: 'junction' },
  
  { code: 'SC', name: 'Secunderabad Junction', zone: 'SCR', state: 'Telangana', division: 'Secunderabad', platforms: 10, type: 'junction' },
  { code: 'HYB', name: 'Hyderabad Deccan', zone: 'SCR', state: 'Telangana', division: 'Secunderabad', platforms: 6, type: 'terminal' },
  
  // Major Junctions
  { code: 'ADI', name: 'Ahmedabad Junction', zone: 'WR', state: 'Gujarat', division: 'Ahmedabad', platforms: 12, type: 'junction' },
  { code: 'JP', name: 'Jaipur Junction', zone: 'NWR', state: 'Rajasthan', division: 'Jaipur', platforms: 6, type: 'junction' },
  { code: 'LKO', name: 'Lucknow Charbagh', zone: 'NR', state: 'Uttar Pradesh', division: 'Lucknow', platforms: 9, type: 'junction' },
  { code: 'LJN', name: 'Lucknow Junction', zone: 'NER', state: 'Uttar Pradesh', division: 'Lucknow', platforms: 7, type: 'junction' },
  { code: 'CNB', name: 'Kanpur Central', zone: 'NCR', state: 'Uttar Pradesh', division: 'Prayagraj', platforms: 10, type: 'junction' },
  { code: 'PNBE', name: 'Patna Junction', zone: 'ECR', state: 'Bihar', division: 'Danapur', platforms: 10, type: 'junction' },
  { code: 'GKP', name: 'Gorakhpur Junction', zone: 'NER', state: 'Uttar Pradesh', division: 'Varanasi', platforms: 10, type: 'junction' },
  { code: 'BSB', name: 'Varanasi Junction', zone: 'NER', state: 'Uttar Pradesh', division: 'Varanasi', platforms: 9, type: 'junction' },
  { code: 'AGC', name: 'Agra Cantt', zone: 'NCR', state: 'Uttar Pradesh', division: 'Agra', platforms: 7, type: 'junction' },
  { code: 'BPL', name: 'Bhopal Junction', zone: 'WCR', state: 'Madhya Pradesh', division: 'Bhopal', platforms: 6, type: 'junction' },
  { code: 'JBP', name: 'Jabalpur Junction', zone: 'WCR', state: 'Madhya Pradesh', division: 'Jabalpur', platforms: 7, type: 'junction' },
  { code: 'NGP', name: 'Nagpur Junction', zone: 'CR', state: 'Maharashtra', division: 'Nagpur', platforms: 8, type: 'junction' },
  { code: 'PUNE', name: 'Pune Junction', zone: 'CR', state: 'Maharashtra', division: 'Pune', platforms: 6, type: 'junction' },
  { code: 'SUR', name: 'Solapur Junction', zone: 'CR', state: 'Maharashtra', division: 'Solapur', platforms: 5, type: 'junction' },
  { code: 'CDG', name: 'Chandigarh Junction', zone: 'NR', state: 'Chandigarh', division: 'Ambala', platforms: 5, type: 'junction' },
  { code: 'UMB', name: 'Ambala Cantt Junction', zone: 'NR', state: 'Haryana', division: 'Ambala', platforms: 8, type: 'junction' },
  { code: 'DDN', name: 'Dehradun', zone: 'NR', state: 'Uttarakhand', division: 'Moradabad', platforms: 4, type: 'terminal' },
  
  // South India
  { code: 'CBE', name: 'Coimbatore Junction', zone: 'SR', state: 'Tamil Nadu', division: 'Salem', platforms: 6, type: 'junction' },
  { code: 'MDU', name: 'Madurai Junction', zone: 'SR', state: 'Tamil Nadu', division: 'Madurai', platforms: 6, type: 'junction' },
  { code: 'TVC', name: 'Thiruvananthapuram Central', zone: 'SR', state: 'Kerala', division: 'Thiruvananthapuram', platforms: 5, type: 'terminal' },
  { code: 'ERS', name: 'Ernakulam Junction', zone: 'SR', state: 'Kerala', division: 'Thiruvananthapuram', platforms: 6, type: 'junction' },
  { code: 'CLT', name: 'Kozhikode', zone: 'SR', state: 'Kerala', division: 'Palakkad', platforms: 4, type: 'station' },
  { code: 'VSKP', name: 'Visakhapatnam Junction', zone: 'ECoR', state: 'Andhra Pradesh', division: 'Waltair', platforms: 8, type: 'junction' },
  { code: 'BZA', name: 'Vijayawada Junction', zone: 'SCR', state: 'Andhra Pradesh', division: 'Vijayawada', platforms: 10, type: 'junction' },
  { code: 'TPTY', name: 'Tirupati', zone: 'SCR', state: 'Andhra Pradesh', division: 'Guntakal', platforms: 5, type: 'junction' },
  
  // East & Northeast
  { code: 'GHY', name: 'Guwahati', zone: 'NFR', state: 'Assam', division: 'Lumding', platforms: 6, type: 'junction' },
  { code: 'RNC', name: 'Ranchi Junction', zone: 'SER', state: 'Jharkhand', division: 'Ranchi', platforms: 5, type: 'junction' },
  { code: 'TATA', name: 'Tatanagar Junction', zone: 'SER', state: 'Jharkhand', division: 'Chakradharpur', platforms: 6, type: 'junction' },
  { code: 'BBS', name: 'Bhubaneswar', zone: 'ECoR', state: 'Odisha', division: 'Khurda Road', platforms: 6, type: 'junction' },
  { code: 'PURI', name: 'Puri', zone: 'ECoR', state: 'Odisha', division: 'Khurda Road', platforms: 7, type: 'terminal' },
  
  // North India
  { code: 'JAT', name: 'Jammu Tawi', zone: 'NR', state: 'Jammu & Kashmir', division: 'Firozpur', platforms: 4, type: 'terminal' },
  { code: 'ASR', name: 'Amritsar Junction', zone: 'NR', state: 'Punjab', division: 'Firozpur', platforms: 6, type: 'junction' },
  { code: 'JUC', name: 'Jalandhar City', zone: 'NR', state: 'Punjab', division: 'Firozpur', platforms: 5, type: 'junction' },
  { code: 'UDZ', name: 'Udaipur City', zone: 'NWR', state: 'Rajasthan', division: 'Ajmer', platforms: 3, type: 'station' },
  { code: 'AII', name: 'Ajmer Junction', zone: 'NWR', state: 'Rajasthan', division: 'Ajmer', platforms: 5, type: 'junction' },
  { code: 'JU', name: 'Jodhpur Junction', zone: 'NWR', state: 'Rajasthan', division: 'Jodhpur', platforms: 6, type: 'junction' },
  { code: 'BKN', name: 'Bikaner Junction', zone: 'NWR', state: 'Rajasthan', division: 'Bikaner', platforms: 5, type: 'junction' },
];

/**
 * Find station by code or name
 */
export function findStation(query) {
  const q = query.toLowerCase().trim();
  return stations.find(s => 
    s.code.toLowerCase() === q || 
    s.name.toLowerCase().includes(q)
  );
}

/**
 * Search stations by partial match
 */
export function searchStations(query, limit = 10) {
  const q = query.toLowerCase().trim();
  return stations
    .filter(s => 
      s.code.toLowerCase().includes(q) || 
      s.name.toLowerCase().includes(q) ||
      s.state.toLowerCase().includes(q)
    )
    .slice(0, limit);
}

/**
 * Get stations by zone
 */
export function getStationsByZone(zone) {
  return stations.filter(s => s.zone === zone);
}

/**
 * Get stations by state
 */
export function getStationsByState(state) {
  const q = state.toLowerCase();
  return stations.filter(s => s.state.toLowerCase().includes(q));
}

export default stations;

