// Test Api Simulation
export interface StandardRateData {
  id: string;
  dateUpdated: string;
  rateSetName: string;
  mode: string;
  client: string;
  carrier: string;
  region: string;
  group: string;
  clientContact: string;
  carrierContact: string;
}

const generateMockRate = (index: number): StandardRateData => {
  const modes = ['Surface', 'Parcel', 'Air', 'Freight Forwarder', 'SPOT QUOTE', 'Surface FTL', 'Surface LTL'];
  const clients = ['Johnson Controls', 'MASCO CANADA', 'Dell Inc', 'Lenovo', 'ABERGROMBIE &', 'Apple Incorporated', 'AVIAT', 'Zebra Technologies', 'HP Inc.', 'Trax Technologies', 'DELL (APAC)', 'Vestis Corporation', 'CommScope EMEA'];
  const carriers = ['SPOT QUOTE(TR28)', 'LOOMIS EXPRESS', 'KUEHNE & NAGEL', 'SPOT QUOTE(TR28)', 'CEVA FREIGHT LL', 'RXO CAPACITY SO', 'UPS TRADE DIREC', 'UPS AIR FREIGHT', 'TNT EXPRESS LLC', 'DHL EXPRESS(DH', 'HERT, S S TRUCKI', 'TNT EXPRESS LLC', 'AUTOTRANSPORT', 'UPS LIST RATES C', 'BLUE DART EXPR', 'XPO LOGISTICS LL', 'SCHENKER LOGIS', 'UPSI-UPS SCS CU', 'UNITED PARCEL S'];
  const regions = ['GLOBAL', 'AMR', 'LA', 'EMEA', 'LATAM'];
  const contacts = ['Lance Hightower', 'Francis Shih', 'Alina Gonzalez', 'Loued Villaflor', 'Jesus Espinoza', 'Bob Lai', 'Ma. Vivincia Pan', 'SANDEEP(LLEN)'];

  const rateSetNames = [
    'JCIN_SPOT_QUOTE New_V2',
    'MCAN_LMEF_PARCEL',
    'Legacy Dell_Air_Global Inbound South China_KNN',
    'LENOVO_KN_AIR_OCEAN_DG_WH',
    'ANFN_SPOT QUOTE',
    'Legacy Dell_Air_Global Inbound North China_CEVA',
    'APUS_ROKO_SURFACE',
    'LENA_UPST_PARCEL',
    'JCIN_UPSA_US',
    'AVAP_TNTC_PARCEL_CZ',
    'APLA_DHLC_PARCEL_BR',
    'DWTN_HSSG_SURFACE_FTL',
    'ZBRA_TNTC_PARCEL_ES',
    'HPI_AUTOTRANSPORTES INTERNACÍONAL_LA_Surface_V1',
    'UPSA_LIST RATE_IE',
    'DELA_Legacy Dell_Air_Global Inbound South China_KNN',
    'ZBRA_UPSN_PARCEL1_CZ',
    'L DELA_OB_INDIA_PER KG RATE CARD_BLUEDART',
    'VEST_XPOL_SURFACE_LTL',
    'COML_SNL4_SURFACE'
  ];

  return {
    id: `${index.toString().padStart(8, '0')}...`,
    dateUpdated: 'August 01, 2025',
    rateSetName: rateSetNames[index % rateSetNames.length],
    mode: modes[index % modes.length],
    client: clients[index % clients.length],
    carrier: carriers[index % carriers.length],
    region: regions[index % regions.length],
    group: index % 5 === 0 ? 'Group A' : '',
    clientContact: index % 3 === 0 ? contacts[index % contacts.length] : '',
    carrierContact: contacts[index % contacts.length]
  };
};
export const fetchStandardRates = async ({ 
  page = 1, 
  pageSize = 20,
  filters = [],
  sorting = [],
  globalFilter = ''
}: {
  page?: number;
  pageSize?: number;
  filters?: any[];
  sorting?: Array<{ id: string; desc: boolean }>;
  globalFilter?: string;
}) => {
  await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
  const totalItems = 1000000;
  const allData = Array.from({ length: totalItems }, (_, i) => generateMockRate(i));
  let filteredData = allData;
  
  if (globalFilter) {
    filteredData = filteredData.filter(item => 
      Object.values(item).some(value => 
        value?.toString().toLowerCase().includes(globalFilter.toLowerCase())
      )
    );
  }
  filters.forEach((filter: any) => {
    if (filter.value && typeof filter.value === 'string') {
      filteredData = filteredData.filter(item => 
        item[filter.id as keyof StandardRateData]?.toString().toLowerCase().includes(filter.value.toLowerCase())
      );
    }
  });
  if (sorting.length > 0) {
    const sort = sorting[0];
    filteredData.sort((a, b) => {
      const aVal = a[sort.id as keyof StandardRateData];
      const bVal = b[sort.id as keyof StandardRateData];
      
      if (aVal < bVal) return sort.desc ? 1 : -1;
      if (aVal > bVal) return sort.desc ? -1 : 1;
      return 0;
    });
  }
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const pageData = filteredData.slice(start, end);
  
  return {
    data: pageData,
    total: filteredData.length,
    page: page,
    pageSize,
    hasNextPage: end < filteredData.length
  };
};
