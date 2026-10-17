import { LOCATION_DATA } from '../data/locations';

export interface LocationLookup {
  country: string;
  state: string;
  city: string;
}

// Comprehensive offline directory of key postal / zip codes for sub-millisecond instant autofill
const KNOWN_EXACT_ZIPS: Record<string, LocationLookup> = {
  // Sacred Dham & ISKCON Centers
  '411043': { country: 'India', state: 'Maharashtra', city: 'Pune' },
  '411005': { country: 'India', state: 'Maharashtra', city: 'Pune' },
  '411048': { country: 'India', state: 'Maharashtra', city: 'Pune' },
  '411001': { country: 'India', state: 'Maharashtra', city: 'Pune' },
  '411038': { country: 'India', state: 'Maharashtra', city: 'Pune' },
  '411014': { country: 'India', state: 'Maharashtra', city: 'Pune' },
  '411057': { country: 'India', state: 'Maharashtra', city: 'Pune' },
  '281121': { country: 'India', state: 'Uttar Pradesh', city: 'Vrindavan' },
  '281001': { country: 'India', state: 'Uttar Pradesh', city: 'Mathura' },
  '741313': { country: 'India', state: 'West Bengal', city: 'Mayapur' },
  '400049': { country: 'India', state: 'Maharashtra', city: 'Mumbai' },
  '400001': { country: 'India', state: 'Maharashtra', city: 'Mumbai' },
  '400050': { country: 'India', state: 'Maharashtra', city: 'Mumbai' },
  '400703': { country: 'India', state: 'Maharashtra', city: 'Navi Mumbai' },
  '400601': { country: 'India', state: 'Maharashtra', city: 'Thane' },
  '560010': { country: 'India', state: 'Karnataka', city: 'Bengaluru' },
  '560001': { country: 'India', state: 'Karnataka', city: 'Bengaluru' },
  '110065': { country: 'India', state: 'Delhi NCR', city: 'South Delhi' },
  '110001': { country: 'India', state: 'Delhi NCR', city: 'New Delhi' },
  '110002': { country: 'India', state: 'Delhi NCR', city: 'Central Delhi' },
  '110007': { country: 'India', state: 'Delhi NCR', city: 'North Delhi' },
  '110092': { country: 'India', state: 'Delhi NCR', city: 'East Delhi' },
  '110058': { country: 'India', state: 'Delhi NCR', city: 'West Delhi' },
  '221001': { country: 'India', state: 'Uttar Pradesh', city: 'Varanasi' },
  '224123': { country: 'India', state: 'Uttar Pradesh', city: 'Ayodhya' },
  '226001': { country: 'India', state: 'Uttar Pradesh', city: 'Lucknow' },
  '201301': { country: 'India', state: 'Uttar Pradesh', city: 'Noida' },
  '282001': { country: 'India', state: 'Uttar Pradesh', city: 'Agra' },
  '208001': { country: 'India', state: 'Uttar Pradesh', city: 'Kanpur' },
  '211001': { country: 'India', state: 'Uttar Pradesh', city: 'Prayagraj' },
  '700001': { country: 'India', state: 'West Bengal', city: 'Kolkata' },
  '711101': { country: 'India', state: 'West Bengal', city: 'Howrah' },
  '380001': { country: 'India', state: 'Gujarat', city: 'Ahmedabad' },
  '361335': { country: 'India', state: 'Gujarat', city: 'Dwarka' },
  '395001': { country: 'India', state: 'Gujarat', city: 'Surat' },
  '390001': { country: 'India', state: 'Gujarat', city: 'Vadodara' },
  '360001': { country: 'India', state: 'Gujarat', city: 'Rajkot' },
  '382010': { country: 'India', state: 'Gujarat', city: 'Gandhinagar' },
  '570001': { country: 'India', state: 'Karnataka', city: 'Mysuru' },
  '575001': { country: 'India', state: 'Karnataka', city: 'Mangaluru' },
  '576101': { country: 'India', state: 'Karnataka', city: 'Udupi' },
  '600001': { country: 'India', state: 'Tamil Nadu', city: 'Chennai' },
  '625001': { country: 'India', state: 'Tamil Nadu', city: 'Madurai' },
  '641001': { country: 'India', state: 'Tamil Nadu', city: 'Coimbatore' },
  '631501': { country: 'India', state: 'Tamil Nadu', city: 'Kanchipuram' },
  '623526': { country: 'India', state: 'Tamil Nadu', city: 'Rameswaram' },
  '302001': { country: 'India', state: 'Rajasthan', city: 'Jaipur' },
  '342001': { country: 'India', state: 'Rajasthan', city: 'Jodhpur' },
  '313001': { country: 'India', state: 'Rajasthan', city: 'Udaipur' },
  '305001': { country: 'India', state: 'Rajasthan', city: 'Ajmer' },
  '143001': { country: 'India', state: 'Punjab', city: 'Amritsar' },
  '141001': { country: 'India', state: 'Punjab', city: 'Ludhiana' },
  '517501': { country: 'India', state: 'Andhra Pradesh', city: 'Tirupati' },
  '530001': { country: 'India', state: 'Andhra Pradesh', city: 'Visakhapatnam' },
  '500001': { country: 'India', state: 'Telangana', city: 'Hyderabad' },
  '695001': { country: 'India', state: 'Kerala', city: 'Thiruvananthapuram' },
  '682001': { country: 'India', state: 'Kerala', city: 'Kochi' },
  '680101': { country: 'India', state: 'Kerala', city: 'Guruvayur' },
  '456001': { country: 'India', state: 'Madhya Pradesh', city: 'Ujjain' },
  '452001': { country: 'India', state: 'Madhya Pradesh', city: 'Indore' },
  '462001': { country: 'India', state: 'Madhya Pradesh', city: 'Bhopal' },
  '752001': { country: 'India', state: 'Odisha', city: 'Puri' },
  '751001': { country: 'India', state: 'Odisha', city: 'Bhubaneswar' },
  '136118': { country: 'India', state: 'Haryana', city: 'Kurukshetra' },
  '122001': { country: 'India', state: 'Haryana', city: 'Gurugram' },
  '121001': { country: 'India', state: 'Haryana', city: 'Faridabad' },
  '800001': { country: 'India', state: 'Bihar', city: 'Patna' },
  '823001': { country: 'India', state: 'Bihar', city: 'Gaya' },
  '249201': { country: 'India', state: 'Uttarakhand', city: 'Rishikesh' },
  '249401': { country: 'India', state: 'Uttarakhand', city: 'Haridwar' },
  '248001': { country: 'India', state: 'Uttarakhand', city: 'Dehradun' },
  '246422': { country: 'India', state: 'Uttarakhand', city: 'Badrinath' },
  '246445': { country: 'India', state: 'Uttarakhand', city: 'Kedarnath' },
  '423109': { country: 'India', state: 'Maharashtra', city: 'Shirdi' },
  '440001': { country: 'India', state: 'Maharashtra', city: 'Nagpur' },
  '422001': { country: 'India', state: 'Maharashtra', city: 'Nashik' },
  '416001': { country: 'India', state: 'Maharashtra', city: 'Kolhapur' },

  // US Major Metros
  '90001': { country: 'United States', state: 'California', city: 'Los Angeles' },
  '90210': { country: 'United States', state: 'California', city: 'Los Angeles' },
  '94102': { country: 'United States', state: 'California', city: 'San Francisco' },
  '92101': { country: 'United States', state: 'California', city: 'San Diego' },
  '95110': { country: 'United States', state: 'California', city: 'San Jose' },
  '95814': { country: 'United States', state: 'California', city: 'Sacramento' },
  '94601': { country: 'United States', state: 'California', city: 'Oakland' },
  '10001': { country: 'United States', state: 'New York', city: 'New York City' },
  '10025': { country: 'United States', state: 'New York', city: 'New York City' },
  '14201': { country: 'United States', state: 'New York', city: 'Buffalo' },
  '77001': { country: 'United States', state: 'Texas', city: 'Houston' },
  '75201': { country: 'United States', state: 'Texas', city: 'Dallas' },
  '78701': { country: 'United States', state: 'Texas', city: 'Austin' },
  '33101': { country: 'United States', state: 'Florida', city: 'Miami' },
  '32801': { country: 'United States', state: 'Florida', city: 'Orlando' },
  '60601': { country: 'United States', state: 'Illinois', city: 'Chicago' },
  '07101': { country: 'United States', state: 'New Jersey', city: 'Newark' },
  '98101': { country: 'United States', state: 'Washington', city: 'Seattle' },
  '02108': { country: 'United States', state: 'Massachusetts', city: 'Boston' },
  '19101': { country: 'United States', state: 'Pennsylvania', city: 'Philadelphia' },
  '30301': { country: 'United States', state: 'Georgia', city: 'Atlanta' },

  // UK
  'SW1A': { country: 'United Kingdom', state: 'England', city: 'London' },
  'EC1A': { country: 'United Kingdom', state: 'England', city: 'London' },
  'W1D': { country: 'United Kingdom', state: 'England', city: 'London' },
  'B1': { country: 'United Kingdom', state: 'England', city: 'Birmingham' },
  'M1': { country: 'United Kingdom', state: 'England', city: 'Manchester' },
  'LS1': { country: 'United Kingdom', state: 'England', city: 'Leeds' },
  'LE1': { country: 'United Kingdom', state: 'England', city: 'Leicester' },
  'WD17': { country: 'United Kingdom', state: 'England', city: 'Watford' },
  'OX1': { country: 'United Kingdom', state: 'England', city: 'Oxford' },
  'CB1': { country: 'United Kingdom', state: 'England', city: 'Cambridge' },
  'EH1': { country: 'United Kingdom', state: 'Scotland', city: 'Edinburgh' },
  'G1': { country: 'United Kingdom', state: 'Scotland', city: 'Glasgow' },
  'CF10': { country: 'United Kingdom', state: 'Wales', city: 'Cardiff' },
  'BT1': { country: 'United Kingdom', state: 'Northern Ireland', city: 'Belfast' },

  // Canada
  'M5V': { country: 'Canada', state: 'Ontario', city: 'Toronto' },
  'K1P': { country: 'Canada', state: 'Ontario', city: 'Ottawa' },
  'L5B': { country: 'Canada', state: 'Ontario', city: 'Mississauga' },
  'V6B': { country: 'Canada', state: 'British Columbia', city: 'Vancouver' },
  'H2Y': { country: 'Canada', state: 'Quebec', city: 'Montreal' },
  'T2P': { country: 'Canada', state: 'Alberta', city: 'Calgary' },

  // Australia
  '2000': { country: 'Australia', state: 'New South Wales', city: 'Sydney' },
  '3000': { country: 'Australia', state: 'Victoria', city: 'Melbourne' },
  '4000': { country: 'Australia', state: 'Queensland', city: 'Brisbane' },
  '6000': { country: 'Australia', state: 'Western Australia', city: 'Perth' },

  // Germany
  '80331': { country: 'Germany', state: 'Bavaria', city: 'Munich' },
  '10115': { country: 'Germany', state: 'Berlin', city: 'Berlin' },
  '60311': { country: 'Germany', state: 'Hesse', city: 'Frankfurt' },
  '50667': { country: 'Germany', state: 'North Rhine-Westphalia', city: 'Cologne' },

  // Singapore
  '018956': { country: 'Singapore', state: 'Central Region', city: 'Downtown Core' },
  '238839': { country: 'Singapore', state: 'Central Region', city: 'Orchard' },
  '307683': { country: 'Singapore', state: 'Central Region', city: 'Novena' },
  '730001': { country: 'Singapore', state: 'North Region', city: 'Woodlands' },
  '609966': { country: 'Singapore', state: 'South / West Region', city: 'Jurong' },
  '520001': { country: 'Singapore', state: 'East Region', city: 'Tampines' },
};

/**
 * Synchronously checks if a zip code matches our comprehensive offline mapping.
 */
export function lookupLocationByZipCode(rawZip: string): LocationLookup | null {
  if (!rawZip || typeof rawZip !== 'string') return null;
  const clean = rawZip.trim().toUpperCase().replace(/\s+/g, '');
  if (!clean) return null;

  // 1. Direct match in exact database
  if (KNOWN_EXACT_ZIPS[clean]) {
    return KNOWN_EXACT_ZIPS[clean];
  }

  // 2. Indian PIN Code Prefix Rules (6 digits)
  if (/^\d{6}$/.test(clean)) {
    const p3 = clean.substring(0, 3);
    const p2 = clean.substring(0, 2);

    // Pune region (411)
    if (p3 === '411') return { country: 'India', state: 'Maharashtra', city: 'Pune' };
    // Mumbai (400)
    if (p3 === '400') return { country: 'India', state: 'Maharashtra', city: 'Mumbai' };
    // Thane / Navi Mumbai (4006 / 4007)
    if (clean.startsWith('4006')) return { country: 'India', state: 'Maharashtra', city: 'Thane' };
    if (clean.startsWith('4007')) return { country: 'India', state: 'Maharashtra', city: 'Navi Mumbai' };
    // Nagpur (440)
    if (p3 === '440') return { country: 'India', state: 'Maharashtra', city: 'Nagpur' };
    // Nashik (422)
    if (p3 === '422') return { country: 'India', state: 'Maharashtra', city: 'Nashik' };
    // Kolhapur (416)
    if (p3 === '416') return { country: 'India', state: 'Maharashtra', city: 'Kolhapur' };
    // Shirdi (4231)
    if (clean.startsWith('4231')) return { country: 'India', state: 'Maharashtra', city: 'Shirdi' };
    // Other Maharashtra (40-44)
    if (['40', '41', '42', '43', '44'].includes(p2)) {
      return { country: 'India', state: 'Maharashtra', city: 'Pune' };
    }

    // Delhi NCR (11)
    if (p2 === '11') {
      return { country: 'India', state: 'Delhi NCR', city: 'New Delhi' };
    }

    // Uttar Pradesh (20-28)
    if (p3 === '281') {
      return { country: 'India', state: 'Uttar Pradesh', city: clean.startsWith('2811') ? 'Vrindavan' : 'Mathura' };
    }
    if (p3 === '221') return { country: 'India', state: 'Uttar Pradesh', city: 'Varanasi' };
    if (p3 === '224') return { country: 'India', state: 'Uttar Pradesh', city: 'Ayodhya' };
    if (p3 === '226') return { country: 'India', state: 'Uttar Pradesh', city: 'Lucknow' };
    if (p3 === '201') return { country: 'India', state: 'Uttar Pradesh', city: 'Noida' };
    if (p3 === '282') return { country: 'India', state: 'Uttar Pradesh', city: 'Agra' };
    if (p3 === '208') return { country: 'India', state: 'Uttar Pradesh', city: 'Kanpur' };
    if (p3 === '211') return { country: 'India', state: 'Uttar Pradesh', city: 'Prayagraj' };
    if (['20', '21', '22', '23', '24', '25', '26', '27', '28'].includes(p2)) {
      return { country: 'India', state: 'Uttar Pradesh', city: 'Vrindavan' };
    }

    // West Bengal (70-74)
    if (clean.startsWith('7413') || clean.startsWith('741')) return { country: 'India', state: 'West Bengal', city: 'Mayapur' };
    if (p3 === '700') return { country: 'India', state: 'West Bengal', city: 'Kolkata' };
    if (p3 === '711') return { country: 'India', state: 'West Bengal', city: 'Howrah' };
    if (['70', '71', '72', '73', '74'].includes(p2)) {
      return { country: 'India', state: 'West Bengal', city: 'Kolkata' };
    }

    // Gujarat (38-39, 36)
    if (p3 === '380') return { country: 'India', state: 'Gujarat', city: 'Ahmedabad' };
    if (clean.startsWith('3613') || clean.startsWith('361')) return { country: 'India', state: 'Gujarat', city: 'Dwarka' };
    if (p3 === '395') return { country: 'India', state: 'Gujarat', city: 'Surat' };
    if (p3 === '390') return { country: 'India', state: 'Gujarat', city: 'Vadodara' };
    if (p3 === '360') return { country: 'India', state: 'Gujarat', city: 'Rajkot' };
    if (p3 === '382') return { country: 'India', state: 'Gujarat', city: 'Gandhinagar' };
    if (['36', '37', '38', '39'].includes(p2)) {
      return { country: 'India', state: 'Gujarat', city: 'Ahmedabad' };
    }

    // Karnataka (56-59)
    if (p3 === '560') return { country: 'India', state: 'Karnataka', city: 'Bengaluru' };
    if (p3 === '570') return { country: 'India', state: 'Karnataka', city: 'Mysuru' };
    if (p3 === '575') return { country: 'India', state: 'Karnataka', city: 'Mangaluru' };
    if (p3 === '576') return { country: 'India', state: 'Karnataka', city: 'Udupi' };
    if (['56', '57', '58', '59'].includes(p2)) {
      return { country: 'India', state: 'Karnataka', city: 'Bengaluru' };
    }

    // Tamil Nadu (60-64)
    if (p3 === '600') return { country: 'India', state: 'Tamil Nadu', city: 'Chennai' };
    if (p3 === '625') return { country: 'India', state: 'Tamil Nadu', city: 'Madurai' };
    if (p3 === '641') return { country: 'India', state: 'Tamil Nadu', city: 'Coimbatore' };
    if (p3 === '631') return { country: 'India', state: 'Tamil Nadu', city: 'Kanchipuram' };
    if (clean.startsWith('6235')) return { country: 'India', state: 'Tamil Nadu', city: 'Rameswaram' };
    if (['60', '61', '62', '63', '64'].includes(p2)) {
      return { country: 'India', state: 'Tamil Nadu', city: 'Chennai' };
    }

    // Rajasthan (30-34)
    if (p3 === '302') return { country: 'India', state: 'Rajasthan', city: 'Jaipur' };
    if (p3 === '342') return { country: 'India', state: 'Rajasthan', city: 'Jodhpur' };
    if (p3 === '313') return { country: 'India', state: 'Rajasthan', city: 'Udaipur' };
    if (p3 === '324') return { country: 'India', state: 'Rajasthan', city: 'Kota' };
    if (p3 === '305') return { country: 'India', state: 'Rajasthan', city: 'Ajmer' };
    if (['30', '31', '32', '33', '34'].includes(p2)) {
      return { country: 'India', state: 'Rajasthan', city: 'Jaipur' };
    }

    // Punjab (14-15)
    if (p3 === '143') return { country: 'India', state: 'Punjab', city: 'Amritsar' };
    if (p3 === '141') return { country: 'India', state: 'Punjab', city: 'Ludhiana' };
    if (p3 === '144') return { country: 'India', state: 'Punjab', city: 'Jalandhar' };
    if (['14', '15'].includes(p2)) {
      return { country: 'India', state: 'Punjab', city: 'Amritsar' };
    }

    // Andhra Pradesh (51-53)
    if (clean.startsWith('5175') || clean.startsWith('517')) return { country: 'India', state: 'Andhra Pradesh', city: 'Tirupati' };
    if (p3 === '530') return { country: 'India', state: 'Andhra Pradesh', city: 'Visakhapatnam' };
    if (p3 === '520') return { country: 'India', state: 'Andhra Pradesh', city: 'Vijayawada' };
    if (['51', '52', '53'].includes(p2)) {
      return { country: 'India', state: 'Andhra Pradesh', city: 'Tirupati' };
    }

    // Telangana (50)
    if (p2 === '50') return { country: 'India', state: 'Telangana', city: 'Hyderabad' };

    // Kerala (67-69)
    if (p3 === '695') return { country: 'India', state: 'Kerala', city: 'Thiruvananthapuram' };
    if (p3 === '682') return { country: 'India', state: 'Kerala', city: 'Kochi' };
    if (clean.startsWith('6801') || clean.startsWith('680')) return { country: 'India', state: 'Kerala', city: 'Guruvayur' };
    if (['67', '68', '69'].includes(p2)) {
      return { country: 'India', state: 'Kerala', city: 'Kochi' };
    }

    // Madhya Pradesh (45-48)
    if (p3 === '456') return { country: 'India', state: 'Madhya Pradesh', city: 'Ujjain' };
    if (p3 === '452') return { country: 'India', state: 'Madhya Pradesh', city: 'Indore' };
    if (p3 === '462') return { country: 'India', state: 'Madhya Pradesh', city: 'Bhopal' };
    if (['45', '46', '47', '48'].includes(p2)) {
      return { country: 'India', state: 'Madhya Pradesh', city: 'Indore' };
    }

    // Odisha (75-76)
    if (clean.startsWith('7520') || clean.startsWith('752')) return { country: 'India', state: 'Odisha', city: 'Puri' };
    if (p3 === '751') return { country: 'India', state: 'Odisha', city: 'Bhubaneswar' };
    if (['75', '76'].includes(p2)) {
      return { country: 'India', state: 'Odisha', city: 'Puri' };
    }

    // Haryana (12-13)
    if (clean.startsWith('1361') || clean.startsWith('136')) return { country: 'India', state: 'Haryana', city: 'Kurukshetra' };
    if (p3 === '122') return { country: 'India', state: 'Haryana', city: 'Gurugram' };
    if (p3 === '121') return { country: 'India', state: 'Haryana', city: 'Faridabad' };
    if (['12', '13'].includes(p2)) {
      return { country: 'India', state: 'Haryana', city: 'Gurugram' };
    }

    // Bihar (80-85)
    if (p3 === '800') return { country: 'India', state: 'Bihar', city: 'Patna' };
    if (p3 === '823') return { country: 'India', state: 'Bihar', city: 'Gaya' };
    if (['80', '81', '82', '83', '84', '85'].includes(p2)) {
      return { country: 'India', state: 'Bihar', city: 'Patna' };
    }

    // Uttarakhand (24)
    if (clean.startsWith('2492') || clean.startsWith('249')) return { country: 'India', state: 'Uttarakhand', city: 'Rishikesh' };
    if (clean.startsWith('248')) return { country: 'India', state: 'Uttarakhand', city: 'Dehradun' };
    if (clean.startsWith('246422')) return { country: 'India', state: 'Uttarakhand', city: 'Badrinath' };
    if (clean.startsWith('246445')) return { country: 'India', state: 'Uttarakhand', city: 'Kedarnath' };
    if (p2 === '24') {
      return { country: 'India', state: 'Uttarakhand', city: 'Rishikesh' };
    }

    return { country: 'India', state: 'Maharashtra', city: 'Pune' };
  }

  // 3. US Zip Codes (5 digits)
  if (/^\d{5}$/.test(clean)) {
    const num = parseInt(clean, 10);
    if (num >= 90001 && num <= 96162) return { country: 'United States', state: 'California', city: num >= 94000 && num <= 94199 ? 'San Francisco' : num >= 92000 && num <= 92199 ? 'San Diego' : 'Los Angeles' };
    if (num >= 10001 && num <= 14925) return { country: 'United States', state: 'New York', city: num >= 14000 ? 'Buffalo' : 'New York City' };
    if (num >= 75001 && num <= 79999) return { country: 'United States', state: 'Texas', city: num >= 77000 && num <= 77299 ? 'Houston' : num >= 78700 && num <= 78799 ? 'Austin' : 'Dallas' };
    if (num >= 32003 && num <= 34997) return { country: 'United States', state: 'Florida', city: num >= 32800 && num <= 32899 ? 'Orlando' : num >= 33600 && num <= 33699 ? 'Tampa' : 'Miami' };
    if (num >= 60001 && num <= 62999) return { country: 'United States', state: 'Illinois', city: 'Chicago' };
    if (num >= 7001 && num <= 8989) return { country: 'United States', state: 'New Jersey', city: 'Newark' };
    if (num >= 98001 && num <= 99403) return { country: 'United States', state: 'Washington', city: 'Seattle' };
    if (num >= 1001 && num <= 2791) return { country: 'United States', state: 'Massachusetts', city: 'Boston' };
    if (num >= 15001 && num <= 19640) return { country: 'United States', state: 'Pennsylvania', city: 'Philadelphia' };
    if (num >= 30002 && num <= 31999) return { country: 'United States', state: 'Georgia', city: 'Atlanta' };
    // Germany 5-digit PLZ
    if (clean.startsWith('80') || clean.startsWith('81')) return { country: 'Germany', state: 'Bavaria', city: 'Munich' };
    if (clean.startsWith('10') || clean.startsWith('11') || clean.startsWith('12')) return { country: 'Germany', state: 'Berlin', city: 'Berlin' };
    if (clean.startsWith('60') || clean.startsWith('65')) return { country: 'Germany', state: 'Hesse', city: 'Frankfurt' };
    if (clean.startsWith('50') || clean.startsWith('40') || clean.startsWith('44') || clean.startsWith('53')) return { country: 'Germany', state: 'North Rhine-Westphalia', city: 'Cologne' };
  }

  // 4. UK Postcodes (e.g. SW1A, B1, M1, EC1, etc.)
  if (/^[A-Z]{1,2}\d/.test(clean)) {
    if (clean.startsWith('SW') || clean.startsWith('EC') || clean.startsWith('WC') || clean.startsWith('SE') || clean.startsWith('NW') || clean.startsWith('W') || clean.startsWith('E') || clean.startsWith('N')) {
      return { country: 'United Kingdom', state: 'England', city: 'London' };
    }
    if (clean.startsWith('B')) return { country: 'United Kingdom', state: 'England', city: 'Birmingham' };
    if (clean.startsWith('M')) return { country: 'United Kingdom', state: 'England', city: 'Manchester' };
    if (clean.startsWith('LS')) return { country: 'United Kingdom', state: 'England', city: 'Leeds' };
    if (clean.startsWith('LE')) return { country: 'United Kingdom', state: 'England', city: 'Leicester' };
    if (clean.startsWith('WD')) return { country: 'United Kingdom', state: 'England', city: 'Watford' };
    if (clean.startsWith('OX')) return { country: 'United Kingdom', state: 'England', city: 'Oxford' };
    if (clean.startsWith('CB')) return { country: 'United Kingdom', state: 'England', city: 'Cambridge' };
    if (clean.startsWith('EH')) return { country: 'United Kingdom', state: 'Scotland', city: 'Edinburgh' };
    if (clean.startsWith('G')) return { country: 'United Kingdom', state: 'Scotland', city: 'Glasgow' };
    if (clean.startsWith('CF')) return { country: 'United Kingdom', state: 'Wales', city: 'Cardiff' };
    if (clean.startsWith('BT')) return { country: 'United Kingdom', state: 'Northern Ireland', city: 'Belfast' };
  }

  // 5. Canada Postcodes (e.g. M5V, K1P, V6B)
  if (/^[A-Z]\d[A-Z]/.test(clean)) {
    if (clean.startsWith('M')) return { country: 'Canada', state: 'Ontario', city: 'Toronto' };
    if (clean.startsWith('K')) return { country: 'Canada', state: 'Ontario', city: 'Ottawa' };
    if (clean.startsWith('L')) return { country: 'Canada', state: 'Ontario', city: 'Mississauga' };
    if (clean.startsWith('V')) return { country: 'Canada', state: 'British Columbia', city: 'Vancouver' };
    if (clean.startsWith('H')) return { country: 'Canada', state: 'Quebec', city: 'Montreal' };
    if (clean.startsWith('G')) return { country: 'Canada', state: 'Quebec', city: 'Quebec City' };
    if (clean.startsWith('T')) return { country: 'Canada', state: 'Alberta', city: 'Calgary' };
  }

  // 6. Australia (4 digits)
  if (/^\d{4}$/.test(clean)) {
    const n = parseInt(clean, 10);
    if (n >= 2000 && n <= 2999) return { country: 'Australia', state: 'New South Wales', city: 'Sydney' };
    if (n >= 3000 && n <= 3999) return { country: 'Australia', state: 'Victoria', city: 'Melbourne' };
    if (n >= 4000 && n <= 4999) return { country: 'Australia', state: 'Queensland', city: 'Brisbane' };
    if (n >= 6000 && n <= 6999) return { country: 'Australia', state: 'Western Australia', city: 'Perth' };
  }

  // 7. Singapore (6 digits)
  if (/^\d{6}$/.test(clean)) {
    if (clean.startsWith('01') || clean.startsWith('02') || clean.startsWith('03') || clean.startsWith('04') || clean.startsWith('05') || clean.startsWith('06') || clean.startsWith('07') || clean.startsWith('08')) {
      return { country: 'Singapore', state: 'Central Region', city: 'Downtown Core' };
    }
    if (clean.startsWith('22') || clean.startsWith('23')) return { country: 'Singapore', state: 'Central Region', city: 'Orchard' };
    if (clean.startsWith('30')) return { country: 'Singapore', state: 'Central Region', city: 'Novena' };
    if (clean.startsWith('73') || clean.startsWith('75') || clean.startsWith('76')) return { country: 'Singapore', state: 'North Region', city: 'Woodlands' };
    if (clean.startsWith('60') || clean.startsWith('61') || clean.startsWith('62') || clean.startsWith('63') || clean.startsWith('64')) return { country: 'Singapore', state: 'South / West Region', city: 'Jurong' };
    if (clean.startsWith('51') || clean.startsWith('52') || clean.startsWith('46') || clean.startsWith('47') || clean.startsWith('48')) return { country: 'Singapore', state: 'East Region', city: 'Tampines' };
  }

  return null;
}

/**
 * Validates and ensures the resolved location is present in our LOCATION_DATA hierarchy,
 * falling back gracefully if necessary.
 */
export function sanitizeResolvedLocation(lookup: LocationLookup): LocationLookup {
  const country = LOCATION_DATA[lookup.country] ? lookup.country : 'India';
  const availableStates = Object.keys(LOCATION_DATA[country] || {});
  
  let state = availableStates.find((s) => s.toLowerCase() === lookup.state.toLowerCase()) || lookup.state;
  if (!LOCATION_DATA[country]?.[state]) {
    state = availableStates[0] || 'Other State';
  }

  const availableCities = LOCATION_DATA[country]?.[state] || ['Other City'];
  let city = availableCities.find((c) => c.toLowerCase() === lookup.city.toLowerCase()) || lookup.city;
  if (!availableCities.includes(city)) {
    city = availableCities[0] || 'Other City';
  }

  return { country, state, city };
}
