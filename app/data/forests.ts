export const forestReserves = [
    {
      id: 'viphya',
      name: 'Viphya Forest Reserve',
      region: 'Northern',
      district: 'Mzimba',
      area: '52,000 hectares',
      established: '1947',
      type: 'National Forest Reserve',
      status: 'Protected',
      description:
        'The largest forest reserve in Malawi, featuring extensive pine and eucalyptus plantations alongside indigenous forest patches. A crucial water catchment area for northern Malawi.',
      biodiversity: {
        trees: 45,
        wildlife: ['Blue monkey', 'Bushbuck', 'Duiker', 'Wild pig', 'Leopard'],
        endangered: ['African wild dog', 'Samango monkey']
      },
      activities: ['Hiking', 'Bird watching', 'Photography', 'Camping', 'Educational tours'],
      facilities: ['Visitor center', 'Camping sites', 'Hiking trails', 'Picnic areas', 'Toilets'],
      access: {
        difficulty: 'Moderate',
        permits: true,
        fees: 'K2,000 per person per day',
        bestTime: 'May to September (dry season)'
      },
      contact: {
        manager: 'Mr. Joseph Banda',
        phone: '+265 1 355 123',
        email: 'viphya@forestry.gov.mw'
      },
      image: 'viphya_01.jpg',
      coordinates: "11°30'S, 33°45'E",
      highlights: [
        'Largest plantation forest in southern Africa',
        'Important water catchment for 3 major rivers',
        'Home to rare Samango monkeys'
      ],
      threats: ['Illegal logging', 'Encroachment', 'Fire'],
      managementPlan: '2023-2030 Management Plan focusing on conservation and sustainable use'
    },
    {
      id: 'chimaliro',
      name: 'Chimaliro Forest Reserve',
      region: 'Central',
      district: 'Kasungu',
      area: '4,200 hectares',
      established: '1924',
      type: 'National Forest Reserve',
      status: 'Protected',
      description:
        'One of the oldest forest reserves in Malawi, containing pristine miombo woodland and serving as a critical habitat for diverse wildlife species.',
      biodiversity: {
        trees: 78,
        wildlife: ['Elephant', 'Buffalo', 'Sable antelope', 'Eland', 'Hyena'],
        endangered: ['African elephant', 'Sable antelope']
      },
      activities: ['Wildlife viewing', 'Bird watching', 'Nature walks', 'Research'],
      facilities: ['Research station', 'Guard posts', 'Walking trails'],
      access: {
        difficulty: 'Easy',
        permits: true,
        fees: 'K1,500 per person per day',
        bestTime: 'April to October'
      },
      contact: {
        manager: 'Ms. Grace Mwale',
        phone: '+265 1 262 456',
        email: 'chimaliro@forestry.gov.mw'
      },
      image: 'Chimaliro-Forest-roadside-1771x1328.jpg',
      coordinates: "13°02'S, 33°28'E",
      highlights: [
        'Oldest forest reserve in Malawi',
        'Pristine miombo woodland ecosystem',
        'Important elephant corridor'
      ],
      threats: ['Human-wildlife conflict', 'Poaching', 'Climate change'],
      managementPlan: '2022-2028 Conservation Management Plan with community involvement'
    },
    {
      id: 'michiru',
      name: 'Michiru Mountain Forest Reserve',
      region: 'Southern',
      district: 'Blantyre',
      area: '2,300 hectares',
      established: '1956',
      type: 'Nature Reserve',
      status: 'Protected',
      description:
        'A mountain forest reserve offering spectacular views of Blantyre city and surrounding areas. Features montane forest vegetation and serves as an important watershed.',
      biodiversity: {
        trees: 65,
        wildlife: ['Chacma baboon', 'Vervet monkey', 'Rock hyrax', 'Bushbuck'],
        endangered: ['Cholo alethe (bird)', 'Mountain buzzard']
      },
      activities: ['Hiking', 'Mountain climbing', 'Bird watching', 'Picnicking', 'Photography'],
      facilities: ['Hiking trails', 'Viewpoints', 'Picnic sites', 'Parking area'],
      access: {
        difficulty: 'Challenging',
        permits: false,
        fees: 'Free access',
        bestTime: 'Year-round (avoid rainy season peaks)'
      },
      contact: {
        manager: 'Mr. Daniel Phiri',
        phone: '+265 1 622 789',
        email: 'michiru@forestry.gov.mw'
      },
      image: '480793366_10161218683804157_8725818017835116134_n.jpg',
      coordinates: "15°47'S, 35°01'E",
      highlights: [
        'Panoramic views of Blantyre and Shire Valley',
        'Unique montane forest ecosystem',
        'Popular recreational destination'
      ],
      threats: ['Urban encroachment', 'Pollution', 'Invasive species'],
      managementPlan: '2024-2031 Urban Forest Management Plan'
    },
    {
      id: 'dzalanyama',
      name: 'Dzalanyama Forest Reserve',
      region: 'Central',
      district: 'Lilongwe',
      area: '9,800 hectares',
      established: '1951',
      type: 'National Forest Reserve',
      status: 'Managed Use',
      description:
        'A multipurpose forest reserve combining conservation with sustainable timber production. Important for watershed protection and biodiversity conservation.',
      biodiversity: {
        trees: 82,
        wildlife: ['Bushbuck', 'Duiker', 'Civet', 'Genet', 'Various antelope'],
        endangered: ['Yellow-throated longclaw', 'Miombo rock thrush']
      },
      activities: ['Forest walks', 'Bird watching', 'Educational tours', 'Research'],
      facilities: ['Visitor center', 'Nature trails', 'Research facilities', 'Conference hall'],
      access: {
        difficulty: 'Easy',
        permits: true,
        fees: 'K1,000 per person per day',
        bestTime: 'March to November'
      },
      contact: {
        manager: 'Dr. Sarah Nyirenda',
        phone: '+265 1 789 456',
        email: 'dzalanyama@forestry.gov.mw'
      },
      image: 'landlakenews-1220x817.jpg',
      coordinates: "14°10'S, 33°42'E",
      highlights: [
        'Model for sustainable forest management',
        'Important research and training center',
        'Significant watershed protection role'
      ],
      threats: ['Illegal harvesting', 'Fire', 'Agricultural pressure'],
      managementPlan: '2023-2030 Sustainable Management Plan'
    },
    {
      id: 'zomba',
      name: 'Zomba Mountain Forest Reserve',
      region: 'Southern',
      district: 'Zomba',
      area: '1,800 hectares',
      established: '1913',
      type: 'Nature Reserve',
      status: 'Protected',
      description:
        'Historic mountain forest reserve featuring the iconic Zomba Plateau with its diverse ecosystems, waterfalls, and scenic beauty.',
      biodiversity: {
        trees: 95,
        wildlife: ['Samango monkey', 'Bushbuck', 'Blue duiker', 'Rock dassie'],
        endangered: ['Zomba emerald cichlid', 'Cholo alethe']
      },
      activities: ['Hiking', 'Waterfall visits', 'Photography', 'Bird watching', 'Camping'],
      facilities: ['Lodge', 'Camping sites', 'Hiking trails', 'Waterfalls', 'Viewpoints'],
      access: {
        difficulty: 'Moderate',
        permits: false,
        fees: 'K3,000 per vehicle',
        bestTime: 'April to September'
      },
      contact: {
        manager: 'Mr. Patrick Mbewe',
        phone: '+265 1 525 333',
        email: 'zomba@forestry.gov.mw'
      },
      image: 'IMGP3133-1220x800.jpg',
      coordinates: "15°20'S, 35°19'E",
      highlights: [
        'Historic colonial administrative center',
        'Spectacular waterfalls and viewpoints',
        'Endemic species including Zomba emerald cichlid'
      ],
      threats: ['Tourism pressure', 'Erosion', 'Invasive plants'],
      managementPlan: '2024-2032 Ecotourism and Conservation Plan'
    },
    {
      id: 'ntchisi',
      name: 'Ntchisi Forest Reserve',
      region: 'Central',
      district: 'Ntchisi',
      area: '7,500 hectares',
      established: '1934',
      type: 'National Forest Reserve',
      status: 'Restoration',
      description:
        'Mountain forest reserve under active restoration, featuring mixed indigenous and exotic species. Important for watershed protection and climate regulation.',
      biodiversity: {
        trees: 68,
        wildlife: ['Bushbuck', 'Duiker', 'Serval cat', 'Various primates'],
        endangered: ['Mountain buzzard', 'Chirinda apalis']
      },
      activities: ['Hiking', 'Bird watching', 'Educational tours', 'Volunteer restoration'],
      facilities: ['Restoration nursery', 'Walking trails', 'Basic camping'],
      access: {
        difficulty: 'Moderate',
        permits: true,
        fees: 'K1,500 per person per day',
        bestTime: 'May to October'
      },
      contact: {
        manager: 'Ms. Catherine Banda',
        phone: '+265 1 244 567',
        email: 'ntchisi@forestry.gov.mw'
      },
      image: 'Ntchisi-Forest-Reserve-1024x490.jpg',
      coordinates: "13°30'S, 33°53'E",
      highlights: [
        'Active forest restoration project',
        'Community-based conservation model',
        'Important watershed for central region'
      ],
      threats: ['Deforestation pressure', 'Agricultural encroachment', 'Climate change'],
      managementPlan: '2022-2029 Restoration and Community Engagement Plan'
    }
  ];
  