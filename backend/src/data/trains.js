/**
 * Static Indian Railway Trains Dataset
 * Popular trains with schedules and route information
 */

export const trains = [
  // Rajdhani Express Trains
  {
    number: '12301',
    name: 'Howrah Rajdhani Express',
    type: 'Rajdhani',
    source: 'NDLS',
    destination: 'HWH',
    departure: '16:55',
    arrival: '09:55',
    duration: '17:00',
    distance: 1447,
    runDays: [1, 2, 3, 4, 5, 6, 7], // 1=Mon, 7=Sun
    classes: ['1A', '2A', '3A'],
    avgSpeed: 85,
    pantryAvailable: true,
    zone: 'ER',
    route: [
      { code: 'NDLS', arrival: null, departure: '16:55', day: 1, distance: 0, halt: 0 },
      { code: 'CNB', arrival: '22:38', departure: '22:43', day: 1, distance: 440, halt: 5 },
      { code: 'ALD', arrival: '00:35', departure: '00:40', day: 2, distance: 634, halt: 5 },
      { code: 'MGS', arrival: '02:55', departure: '03:00', day: 2, distance: 792, halt: 5 },
      { code: 'GAYA', arrival: '04:55', departure: '05:00', day: 2, distance: 997, halt: 5 },
      { code: 'DHN', arrival: '07:13', departure: '07:18', day: 2, distance: 1193, halt: 5 },
      { code: 'HWH', arrival: '09:55', departure: null, day: 2, distance: 1447, halt: 0 }
    ]
  },
  {
    number: '12302',
    name: 'Howrah Rajdhani Express',
    type: 'Rajdhani',
    source: 'HWH',
    destination: 'NDLS',
    departure: '14:05',
    arrival: '10:00',
    duration: '19:55',
    distance: 1447,
    runDays: [1, 2, 3, 4, 5, 6, 7],
    classes: ['1A', '2A', '3A'],
    avgSpeed: 73,
    pantryAvailable: true,
    zone: 'ER',
    route: [
      { code: 'HWH', arrival: null, departure: '14:05', day: 1, distance: 0, halt: 0 },
      { code: 'DHN', arrival: '16:40', departure: '16:45', day: 1, distance: 254, halt: 5 },
      { code: 'GAYA', arrival: '19:25', departure: '19:30', day: 1, distance: 450, halt: 5 },
      { code: 'MGS', arrival: '21:15', departure: '21:20', day: 1, distance: 655, halt: 5 },
      { code: 'ALD', arrival: '23:45', departure: '23:50', day: 1, distance: 813, halt: 5 },
      { code: 'CNB', arrival: '02:23', departure: '02:28', day: 2, distance: 1007, halt: 5 },
      { code: 'NDLS', arrival: '10:00', departure: null, day: 2, distance: 1447, halt: 0 }
    ]
  },
  {
    number: '12951',
    name: 'Mumbai Rajdhani Express',
    type: 'Rajdhani',
    source: 'NDLS',
    destination: 'BCT',
    departure: '16:25',
    arrival: '08:35',
    duration: '16:10',
    distance: 1384,
    runDays: [1, 2, 3, 4, 5, 6, 7],
    classes: ['1A', '2A', '3A'],
    avgSpeed: 86,
    pantryAvailable: true,
    zone: 'WR',
    route: [
      { code: 'NDLS', arrival: null, departure: '16:25', day: 1, distance: 0, halt: 0 },
      { code: 'KOTA', arrival: '22:03', departure: '22:08', day: 1, distance: 465, halt: 5 },
      { code: 'RTM', arrival: '00:40', departure: '00:45', day: 2, distance: 722, halt: 5 },
      { code: 'BRC', arrival: '03:25', departure: '03:35', day: 2, distance: 952, halt: 10 },
      { code: 'ST', arrival: '05:05', departure: '05:15', day: 2, distance: 1092, halt: 10 },
      { code: 'BCT', arrival: '08:35', departure: null, day: 2, distance: 1384, halt: 0 }
    ]
  },
  {
    number: '12952',
    name: 'Mumbai Rajdhani Express',
    type: 'Rajdhani',
    source: 'BCT',
    destination: 'NDLS',
    departure: '17:00',
    arrival: '08:35',
    duration: '15:35',
    distance: 1384,
    runDays: [1, 2, 3, 4, 5, 6, 7],
    classes: ['1A', '2A', '3A'],
    avgSpeed: 89,
    pantryAvailable: true,
    zone: 'WR',
    route: [
      { code: 'BCT', arrival: null, departure: '17:00', day: 1, distance: 0, halt: 0 },
      { code: 'ST', arrival: '20:05', departure: '20:15', day: 1, distance: 292, halt: 10 },
      { code: 'BRC', arrival: '21:55', departure: '22:05', day: 1, distance: 432, halt: 10 },
      { code: 'RTM', arrival: '00:55', departure: '01:00', day: 2, distance: 662, halt: 5 },
      { code: 'KOTA', arrival: '03:23', departure: '03:28', day: 2, distance: 919, halt: 5 },
      { code: 'NDLS', arrival: '08:35', departure: null, day: 2, distance: 1384, halt: 0 }
    ]
  },

  // Shatabdi Express Trains
  {
    number: '12001',
    name: 'Bhopal Shatabdi Express',
    type: 'Shatabdi',
    source: 'NDLS',
    destination: 'BPL',
    departure: '06:00',
    arrival: '13:40',
    duration: '07:40',
    distance: 701,
    runDays: [1, 2, 3, 4, 5, 6], // Mon-Sat
    classes: ['EC', 'CC'],
    avgSpeed: 91,
    pantryAvailable: true,
    zone: 'WCR',
    route: [
      { code: 'NDLS', arrival: null, departure: '06:00', day: 1, distance: 0, halt: 0 },
      { code: 'AGC', arrival: '07:57', departure: '08:00', day: 1, distance: 195, halt: 3 },
      { code: 'GWL', arrival: '09:20', departure: '09:23', day: 1, distance: 305, halt: 3 },
      { code: 'JHS', arrival: '11:00', departure: '11:03', day: 1, distance: 403, halt: 3 },
      { code: 'BPL', arrival: '13:40', departure: null, day: 1, distance: 701, halt: 0 }
    ]
  },
  {
    number: '12002',
    name: 'Bhopal Shatabdi Express',
    type: 'Shatabdi',
    source: 'BPL',
    destination: 'NDLS',
    departure: '14:30',
    arrival: '22:20',
    duration: '07:50',
    distance: 701,
    runDays: [1, 2, 3, 4, 5, 6],
    classes: ['EC', 'CC'],
    avgSpeed: 89,
    pantryAvailable: true,
    zone: 'WCR',
    route: [
      { code: 'BPL', arrival: null, departure: '14:30', day: 1, distance: 0, halt: 0 },
      { code: 'JHS', arrival: '16:55', departure: '16:58', day: 1, distance: 298, halt: 3 },
      { code: 'GWL', arrival: '18:48', departure: '18:51', day: 1, distance: 396, halt: 3 },
      { code: 'AGC', arrival: '20:10', departure: '20:13', day: 1, distance: 506, halt: 3 },
      { code: 'NDLS', arrival: '22:20', departure: null, day: 1, distance: 701, halt: 0 }
    ]
  },
  {
    number: '12003',
    name: 'Lucknow Swarna Shatabdi',
    type: 'Shatabdi',
    source: 'NDLS',
    destination: 'LKO',
    departure: '06:10',
    arrival: '12:25',
    duration: '06:15',
    distance: 511,
    runDays: [1, 2, 3, 4, 5, 6, 7],
    classes: ['EC', 'CC'],
    avgSpeed: 82,
    pantryAvailable: true,
    zone: 'NR',
    route: [
      { code: 'NDLS', arrival: null, departure: '06:10', day: 1, distance: 0, halt: 0 },
      { code: 'GZB', arrival: '06:38', departure: '06:40', day: 1, distance: 28, halt: 2 },
      { code: 'CNB', arrival: '10:00', departure: '10:05', day: 1, distance: 440, halt: 5 },
      { code: 'LKO', arrival: '12:25', departure: null, day: 1, distance: 511, halt: 0 }
    ]
  },

  // Vande Bharat Express
  {
    number: '22435',
    name: 'Vande Bharat Express',
    type: 'Vande Bharat',
    source: 'NDLS',
    destination: 'BSB',
    departure: '06:00',
    arrival: '14:00',
    duration: '08:00',
    distance: 759,
    runDays: [1, 2, 3, 4, 5, 6, 7],
    classes: ['EC', 'CC'],
    avgSpeed: 95,
    pantryAvailable: true,
    zone: 'NR',
    route: [
      { code: 'NDLS', arrival: null, departure: '06:00', day: 1, distance: 0, halt: 0 },
      { code: 'CNB', arrival: '09:10', departure: '09:12', day: 1, distance: 440, halt: 2 },
      { code: 'ALD', arrival: '10:50', departure: '10:55', day: 1, distance: 634, halt: 5 },
      { code: 'BSB', arrival: '14:00', departure: null, day: 1, distance: 759, halt: 0 }
    ]
  },
  {
    number: '22436',
    name: 'Vande Bharat Express',
    type: 'Vande Bharat',
    source: 'BSB',
    destination: 'NDLS',
    departure: '15:00',
    arrival: '23:00',
    duration: '08:00',
    distance: 759,
    runDays: [1, 2, 3, 4, 5, 6, 7],
    classes: ['EC', 'CC'],
    avgSpeed: 95,
    pantryAvailable: true,
    zone: 'NR',
    route: [
      { code: 'BSB', arrival: null, departure: '15:00', day: 1, distance: 0, halt: 0 },
      { code: 'ALD', arrival: '17:40', departure: '17:45', day: 1, distance: 125, halt: 5 },
      { code: 'CNB', arrival: '19:30', departure: '19:32', day: 1, distance: 319, halt: 2 },
      { code: 'NDLS', arrival: '23:00', departure: null, day: 1, distance: 759, halt: 0 }
    ]
  },

  // Superfast / Express Trains
  {
    number: '12627',
    name: 'Karnataka Express',
    type: 'Superfast',
    source: 'NDLS',
    destination: 'SBC',
    departure: '21:15',
    arrival: '06:40',
    duration: '33:25',
    distance: 2444,
    runDays: [1, 2, 3, 4, 5, 6, 7],
    classes: ['1A', '2A', '3A', 'SL', '2S'],
    avgSpeed: 73,
    pantryAvailable: true,
    zone: 'SWR',
    route: [
      { code: 'NDLS', arrival: null, departure: '21:15', day: 1, distance: 0, halt: 0 },
      { code: 'AGC', arrival: '23:37', departure: '23:42', day: 1, distance: 195, halt: 5 },
      { code: 'GWL', arrival: '01:05', departure: '01:10', day: 2, distance: 305, halt: 5 },
      { code: 'JHS', arrival: '02:57', departure: '03:00', day: 2, distance: 403, halt: 3 },
      { code: 'BPL', arrival: '06:20', departure: '06:30', day: 2, distance: 701, halt: 10 },
      { code: 'NGP', arrival: '14:05', departure: '14:15', day: 2, distance: 1093, halt: 10 },
      { code: 'SC', arrival: '22:50', departure: '23:00', day: 2, distance: 1663, halt: 10 },
      { code: 'GTL', arrival: '02:10', departure: '02:15', day: 3, distance: 1876, halt: 5 },
      { code: 'SBC', arrival: '06:40', departure: null, day: 3, distance: 2444, halt: 0 }
    ]
  },
  {
    number: '12628',
    name: 'Karnataka Express',
    type: 'Superfast',
    source: 'SBC',
    destination: 'NDLS',
    departure: '19:20',
    arrival: '04:30',
    duration: '33:10',
    distance: 2444,
    runDays: [1, 2, 3, 4, 5, 6, 7],
    classes: ['1A', '2A', '3A', 'SL', '2S'],
    avgSpeed: 74,
    pantryAvailable: true,
    zone: 'SWR',
    route: [
      { code: 'SBC', arrival: null, departure: '19:20', day: 1, distance: 0, halt: 0 },
      { code: 'GTL', arrival: '23:40', departure: '23:45', day: 1, distance: 568, halt: 5 },
      { code: 'SC', arrival: '03:15', departure: '03:25', day: 2, distance: 781, halt: 10 },
      { code: 'NGP', arrival: '12:05', departure: '12:15', day: 2, distance: 1351, halt: 10 },
      { code: 'BPL', arrival: '19:15', departure: '19:25', day: 2, distance: 1743, halt: 10 },
      { code: 'JHS', arrival: '22:40', departure: '22:43', day: 2, distance: 2041, halt: 3 },
      { code: 'GWL', arrival: '00:45', departure: '00:50', day: 3, distance: 2139, halt: 5 },
      { code: 'AGC', arrival: '02:05', departure: '02:10', day: 3, distance: 2249, halt: 5 },
      { code: 'NDLS', arrival: '04:30', departure: null, day: 3, distance: 2444, halt: 0 }
    ]
  },
  {
    number: '12259',
    name: 'Duronto Express',
    type: 'Duronto',
    source: 'NDLS',
    destination: 'SBC',
    departure: '20:20',
    arrival: '05:30',
    duration: '33:10',
    distance: 2365,
    runDays: [2, 4, 6], // Tue, Thu, Sat
    classes: ['1A', '2A', '3A'],
    avgSpeed: 71,
    pantryAvailable: true,
    zone: 'SWR',
    route: [
      { code: 'NDLS', arrival: null, departure: '20:20', day: 1, distance: 0, halt: 0 },
      { code: 'SBC', arrival: '05:30', departure: null, day: 3, distance: 2365, halt: 0 }
    ]
  },
  {
    number: '12431',
    name: 'Trivandrum Rajdhani Express',
    type: 'Rajdhani',
    source: 'NDLS',
    destination: 'TVC',
    departure: '10:55',
    arrival: '05:05',
    duration: '42:10',
    distance: 2919,
    runDays: [3, 5], // Wed, Fri
    classes: ['1A', '2A', '3A'],
    avgSpeed: 69,
    pantryAvailable: true,
    zone: 'SR',
    route: [
      { code: 'NDLS', arrival: null, departure: '10:55', day: 1, distance: 0, halt: 0 },
      { code: 'KOTA', arrival: '15:03', departure: '15:08', day: 1, distance: 465, halt: 5 },
      { code: 'RTM', arrival: '18:03', departure: '18:08', day: 1, distance: 722, halt: 5 },
      { code: 'ST', arrival: '22:50', departure: '23:00', day: 1, distance: 1092, halt: 10 },
      { code: 'PNVL', arrival: '02:10', departure: '02:15', day: 2, distance: 1369, halt: 5 },
      { code: 'RN', arrival: '09:58', departure: '10:03', day: 2, distance: 1846, halt: 5 },
      { code: 'MAO', arrival: '12:45', departure: '12:55', day: 2, distance: 1979, halt: 10 },
      { code: 'MAJN', arrival: '18:15', departure: '18:20', day: 2, distance: 2328, halt: 5 },
      { code: 'CLT', arrival: '21:20', departure: '21:25', day: 2, distance: 2471, halt: 5 },
      { code: 'ERS', arrival: '01:00', departure: '01:10', day: 3, distance: 2718, halt: 10 },
      { code: 'TVC', arrival: '05:05', departure: null, day: 3, distance: 2919, halt: 0 }
    ]
  },

  // Garib Rath
  {
    number: '12203',
    name: 'Mumbai Garib Rath',
    type: 'Garib Rath',
    source: 'NDLS',
    destination: 'BCT',
    departure: '16:05',
    arrival: '08:55',
    duration: '16:50',
    distance: 1384,
    runDays: [1, 2, 3, 4, 5, 6, 7],
    classes: ['3A'],
    avgSpeed: 82,
    pantryAvailable: true,
    zone: 'WR',
    route: [
      { code: 'NDLS', arrival: null, departure: '16:05', day: 1, distance: 0, halt: 0 },
      { code: 'MTJ', arrival: '18:00', departure: '18:02', day: 1, distance: 137, halt: 2 },
      { code: 'KOTA', arrival: '22:05', departure: '22:15', day: 1, distance: 465, halt: 10 },
      { code: 'RTM', arrival: '01:05', departure: '01:15', day: 2, distance: 722, halt: 10 },
      { code: 'ADI', arrival: '04:15', departure: '04:25', day: 2, distance: 948, halt: 10 },
      { code: 'BCT', arrival: '08:55', departure: null, day: 2, distance: 1384, halt: 0 }
    ]
  }
];

/**
 * Find train by number
 */
export function findTrainByNumber(trainNumber) {
  return trains.find(t => t.number === trainNumber);
}

/**
 * Find trains by name (partial match)
 */
export function findTrainsByName(name) {
  const q = name.toLowerCase();
  return trains.filter(t => t.name.toLowerCase().includes(q));
}

/**
 * Find trains between two stations
 */
export function findTrainsBetweenStations(source, destination) {
  const srcCode = source.toUpperCase();
  const destCode = destination.toUpperCase();
  
  return trains.filter(train => {
    const srcIndex = train.route.findIndex(r => r.code === srcCode);
    const destIndex = train.route.findIndex(r => r.code === destCode);
    return srcIndex !== -1 && destIndex !== -1 && srcIndex < destIndex;
  });
}

/**
 * Get trains by type
 */
export function getTrainsByType(type) {
  return trains.filter(t => t.type.toLowerCase() === type.toLowerCase());
}

/**
 * Get trains running on a specific day
 */
export function getTrainsRunningOnDay(dayNumber) {
  return trains.filter(t => t.runDays.includes(dayNumber));
}

export default trains;

