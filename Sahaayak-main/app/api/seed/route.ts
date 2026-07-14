import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase/admin';

// Seeds a functional demo dataset into Firestore (platform_stats, ngos, needs,
// volunteers). Safe to re-run: it skips if data already exists unless called
// with ?force=1, which clears the demo collections first and re-seeds.
//
//   GET /api/seed          -> seed only if empty
//   GET /api/seed?force=1  -> wipe demo collections and re-seed

const now = () => new Date().toISOString();
const hoursFromNow = (h: number) => new Date(Date.now() + h * 3600_000).toISOString();
const daysAgo = (d: number) => new Date(Date.now() - d * 86_400_000).toISOString();

// Real coordinates so the map + city filters show meaningful spread.
const LOC = {
  delhi_cp: { location_lat: 28.6315, location_lng: 77.2167, location_address: 'Connaught Place, New Delhi', city: 'Delhi', district: 'New Delhi', state: 'Delhi' },
  delhi_ito: { location_lat: 28.6276, location_lng: 77.2411, location_address: 'ITO, New Delhi', city: 'Delhi', district: 'Central Delhi', state: 'Delhi' },
  delhi_kb: { location_lat: 28.6510, location_lng: 77.1903, location_address: 'Karol Bagh, New Delhi', city: 'Delhi', district: 'Central Delhi', state: 'Delhi' },
  ahmedabad: { location_lat: 23.0225, location_lng: 72.5714, location_address: 'Satellite, Ahmedabad', city: 'Ahmedabad', district: 'Ahmedabad', state: 'Gujarat' },
  ahmedabad_mng: { location_lat: 22.9967, location_lng: 72.6003, location_address: 'Maninagar, Ahmedabad', city: 'Ahmedabad', district: 'Ahmedabad', state: 'Gujarat' },
  rajkot_mavdi: { location_lat: 22.2735, location_lng: 70.7512, location_address: 'Mavdi, Rajkot', city: 'Rajkot', district: 'Rajkot', state: 'Gujarat' },
  rajkot_kalavad: { location_lat: 22.2900, location_lng: 70.7700, location_address: 'Kalavad Road, Rajkot', city: 'Rajkot', district: 'Rajkot', state: 'Gujarat' },
  surat: { location_lat: 21.1702, location_lng: 72.8311, location_address: 'Udhna, Surat', city: 'Surat', district: 'Surat', state: 'Gujarat' },
  vadodara: { location_lat: 22.3072, location_lng: 73.1812, location_address: 'Alkapuri, Vadodara', city: 'Vadodara', district: 'Vadodara', state: 'Gujarat' },
};

async function clearCollection(name: string) {
  const snap = await db.collection(name).get();
  const batch = db.batch();
  snap.docs.forEach((d) => batch.delete(d.ref));
  if (snap.size > 0) await batch.commit();
}

export async function GET(req: Request) {
  try {
    const force = new URL(req.url).searchParams.get('force') === '1';

    // 1. Platform stats — always (re)written. This is a single aggregate doc,
    // so upserting it is non-destructive and guarantees the marketing site's
    // stats bar has data even if the collections were seeded earlier.
    await db.collection('platform_stats').doc('global').set({
      total_volunteers: 2847,
      active_today: 143,
      needs_resolved: 18492,
      ngos_registered: 312,
      cities_covered: 5,
      avg_response_minutes: 23,
      people_helped: 18492,
      volunteer_hours: 45000,
      updated_at: now(),
    });

    const needsSnap = await db.collection('needs').limit(1).get();
    if (!needsSnap.empty && !force) {
      return NextResponse.json({
        seeded: false,
        statsWritten: true,
        message: 'platform_stats refreshed. Needs already present — call /api/seed?force=1 to wipe and re-seed needs/ngos/volunteers.',
      });
    }

    if (force) {
      await Promise.all(['needs', 'ngos', 'volunteers'].map(clearCollection));
    }

    // 2. NGOs / stakeholder partners -----------------------------------------
    const ngos = [
      {
        name: 'Disha Foundation', slug: 'disha-foundation',
        description: 'Empowering marginalized communities through education and healthcare.',
        verification_status: 'verified', focus_areas: ['education', 'medical'],
        sdg_goals: ['SDG3', 'SDG4'], operating_cities: ['Delhi', 'Ahmedabad'],
        volunteers_count: 128, needs_resolved: 940, rating: 4.7, created_at: daysAgo(420),
      },
      {
        name: 'Sanjeevani Relief', slug: 'sanjeevani-relief',
        description: 'Rapid-response disaster relief and food distribution across Gujarat.',
        verification_status: 'verified', focus_areas: ['disaster_relief', 'food', 'shelter'],
        sdg_goals: ['SDG2', 'SDG11'], operating_cities: ['Surat', 'Vadodara', 'Rajkot'],
        volunteers_count: 96, needs_resolved: 610, rating: 4.5, created_at: daysAgo(300),
      },
      {
        name: 'Aarogya Seva', slug: 'aarogya-seva',
        description: 'Mobile medical camps and elderly care for underserved neighbourhoods.',
        verification_status: 'verified', focus_areas: ['medical', 'elderly_care'],
        sdg_goals: ['SDG3'], operating_cities: ['Ahmedabad', 'Rajkot'],
        volunteers_count: 74, needs_resolved: 388, rating: 4.6, created_at: daysAgo(260),
      },
      {
        name: 'Shiksha Setu', slug: 'shiksha-setu',
        description: 'After-school learning support and mid-day nutrition for children.',
        verification_status: 'verified', focus_areas: ['education', 'child_welfare', 'food'],
        sdg_goals: ['SDG4', 'SDG2'], operating_cities: ['Delhi', 'Vadodara'],
        volunteers_count: 152, needs_resolved: 1120, rating: 4.8, created_at: daysAgo(500),
      },
      {
        name: 'Jal Rakshak Trust', slug: 'jal-rakshak-trust',
        description: 'Clean water access, sanitation drives and monsoon preparedness.',
        verification_status: 'under_review', focus_areas: ['water_sanitation', 'disaster_relief'],
        sdg_goals: ['SDG6', 'SDG11'], operating_cities: ['Rajkot', 'Surat'],
        volunteers_count: 41, needs_resolved: 150, rating: 4.2, created_at: daysAgo(120),
      },
    ];

    const ngoIds: Record<string, string> = {};
    for (const ngo of ngos) {
      const ref = await db.collection('ngos').add(ngo);
      ngoIds[ngo.slug] = ref.id;
    }

    // 3. Volunteers -----------------------------------------------------------
    const volunteers = [
      { full_name: 'Arjun Mehta', phone: '+919876543210', city: 'Delhi', status: 'available', skills: ['first_aid', 'logistics'], trust_points: 320, tasks_completed: 47, rating: 4.8, location_lat: 28.6280, location_lng: 77.2100, created_at: daysAgo(210) },
      { full_name: 'Priya Nair', phone: '+919876543211', city: 'Ahmedabad', status: 'busy', skills: ['teaching', 'counselling'], trust_points: 280, tasks_completed: 39, rating: 4.7, location_lat: 23.0230, location_lng: 72.5700, created_at: daysAgo(180) },
      { full_name: 'Rohan Patel', phone: '+919876543212', city: 'Rajkot', status: 'available', skills: ['driving', 'heavy_lifting'], trust_points: 190, tasks_completed: 22, rating: 4.4, location_lat: 22.2740, location_lng: 70.7520, created_at: daysAgo(90) },
      { full_name: 'Sneha Verma', phone: '+919876543213', city: 'Surat', status: 'available', skills: ['medical', 'first_aid'], trust_points: 410, tasks_completed: 61, rating: 4.9, location_lat: 21.1700, location_lng: 72.8320, created_at: daysAgo(340) },
      { full_name: 'Karan Shah', phone: '+919876543214', city: 'Vadodara', status: 'offline', skills: ['cooking', 'distribution'], trust_points: 150, tasks_completed: 18, rating: 4.3, location_lat: 22.3070, location_lng: 73.1810, created_at: daysAgo(75) },
      { full_name: 'Meera Joshi', phone: '+919876543215', city: 'Delhi', status: 'on_break', skills: ['coordination', 'translation'], trust_points: 260, tasks_completed: 33, rating: 4.6, location_lat: 28.6500, location_lng: 77.1910, created_at: daysAgo(160) },
    ];
    for (const v of volunteers) await db.collection('volunteers').add(v);

    // 4. Needs ---------------------------------------------------------------
    // Base fields shared by every need to keep the document shape consistent.
    const base = {
      description_lang: 'en', description_original: null, ward: null,
      upvotes: 0, upvoted_by: [] as string[], downvoted_by: [] as string[], deadline_at: null as string | null,
      volunteers_assigned: 0, required_skills: [] as string[],
      source_type: 'seed', reported_by: null as string | null, ngo_id: null as string | null,
      photo_urls: [] as string[], verified_at: null as string | null,
      gemini_validated: true, gemini_flags: [] as string[],
    };

    const needs: Array<Record<string, unknown>> = [
      // ---- Humanitarian / NGO needs ----
      {
        title: 'Emergency medicines for elderly care home', category: 'medical', status: 'reported',
        description: 'An elderly care facility is out of essential diabetes and blood-pressure medication due to a supply-chain gap.',
        sdg_tags: ['SDG3'], ...LOC.delhi_cp, urgency_score: 8.5, severity_rating: 8,
        population_count: 45, is_time_sensitive: true, volunteers_needed: 2, estimated_hours: 3,
        assignment_type: 'ngo', required_skills: ['medical'],
      },
      {
        title: 'Food distribution camp volunteers required', category: 'food', status: 'verified',
        description: 'Volunteers needed to distribute hot meals to daily-wage workers affected by recent flooding.',
        sdg_tags: ['SDG2', 'SDG10'], ...LOC.surat, urgency_score: 7.2, severity_rating: 6,
        population_count: 200, is_time_sensitive: false, volunteers_needed: 5, volunteers_assigned: 2,
        estimated_hours: 4, assignment_type: 'ngo', ngo_id: ngoIds['sanjeevani-relief'], verified_at: daysAgo(1),
      },
      {
        title: 'Temporary shelter setup for displaced families', category: 'shelter', status: 'in_progress',
        description: 'Physically fit volunteers needed to assemble temporary tents for displaced families.',
        sdg_tags: ['SDG11'], ...LOC.rajkot_mavdi, urgency_score: 9.1, severity_rating: 9,
        population_count: 80, is_time_sensitive: true, deadline_at: hoursFromNow(12),
        volunteers_needed: 8, volunteers_assigned: 5, estimated_hours: 6,
        assignment_type: 'ngo', ngo_id: ngoIds['sanjeevani-relief'], required_skills: ['heavy_lifting'],
      },
      {
        title: 'After-school learning support for children', category: 'education', status: 'assigned',
        description: 'Tutors needed for evening learning support for children of construction workers.',
        sdg_tags: ['SDG4'], ...LOC.vadodara, urgency_score: 5.4, severity_rating: 4,
        population_count: 35, is_time_sensitive: false, volunteers_needed: 4, volunteers_assigned: 4,
        estimated_hours: 10, assignment_type: 'ngo', ngo_id: ngoIds['shiksha-setu'], required_skills: ['teaching'],
      },
      {
        title: 'Mobile medical camp for slum settlement', category: 'medical', status: 'completed',
        description: 'Health screening and basic treatment camp for a low-income settlement.',
        sdg_tags: ['SDG3'], ...LOC.ahmedabad_mng, urgency_score: 6.8, severity_rating: 6,
        population_count: 320, is_time_sensitive: false, volunteers_needed: 6, volunteers_assigned: 6,
        estimated_hours: 8, assignment_type: 'ngo', ngo_id: ngoIds['aarogya-seva'],
        verified_at: daysAgo(9), created_at: daysAgo(10), updated_at: daysAgo(2),
      },
      {
        title: 'Clean drinking water for flood-hit locality', category: 'water_sanitation', status: 'verified',
        description: 'Water purification tablets and tankers needed after contamination of the local supply.',
        sdg_tags: ['SDG6'], ...LOC.surat, urgency_score: 8.9, severity_rating: 8,
        population_count: 500, is_time_sensitive: true, deadline_at: hoursFromNow(24),
        volunteers_needed: 3, estimated_hours: 5, assignment_type: 'ngo', ngo_id: ngoIds['jal-rakshak-trust'],
        verified_at: daysAgo(1),
      },
      // ---- Government / infrastructure needs ----
      {
        title: 'Large pothole causing accidents on main road', category: 'roads_potholes', status: 'reported',
        description: 'A deep pothole near the junction has caused several two-wheeler accidents this week.',
        sdg_tags: ['SDG11'], ...LOC.rajkot_kalavad, urgency_score: 7.5, severity_rating: 7,
        population_count: 0, is_time_sensitive: true, volunteers_needed: 0, estimated_hours: 4,
        assignment_type: 'government', assigned_department: 'pwd',
      },
      {
        title: 'Blocked storm drain flooding the street', category: 'drainage_sewerage', status: 'assigned',
        description: 'Choked drainage line is causing waterlogging up to knee height after every rain.',
        sdg_tags: ['SDG6', 'SDG11'], ...LOC.ahmedabad, urgency_score: 8.2, severity_rating: 8,
        population_count: 0, is_time_sensitive: true, volunteers_needed: 0, estimated_hours: 6,
        assignment_type: 'government', assigned_department: 'drainage',
      },
      {
        title: 'Low water pressure in residential block', category: 'water_supply', status: 'in_progress',
        description: 'Residents report severely reduced water pressure for the past five days.',
        sdg_tags: ['SDG6'], ...LOC.rajkot_mavdi, urgency_score: 6.5, severity_rating: 6,
        population_count: 0, is_time_sensitive: false, volunteers_needed: 0, estimated_hours: 8,
        assignment_type: 'government', assigned_department: 'water_works',
      },
      {
        title: 'Non-functional streetlights on arterial road', category: 'electricity_streetlights', status: 'reported',
        description: 'A 400m stretch of streetlights has been dark for two weeks, raising safety concerns.',
        sdg_tags: ['SDG11'], ...LOC.delhi_ito, urgency_score: 5.9, severity_rating: 5,
        population_count: 0, is_time_sensitive: false, volunteers_needed: 0, estimated_hours: 3,
        assignment_type: 'government', assigned_department: 'electricity',
      },
      {
        title: 'Uncollected garbage pile near market', category: 'garbage_sanitation', status: 'verified',
        description: 'Garbage has not been collected for over a week and is spreading to the market entrance.',
        sdg_tags: ['SDG11', 'SDG3'], ...LOC.delhi_kb, urgency_score: 6.1, severity_rating: 6,
        population_count: 0, is_time_sensitive: false, volunteers_needed: 0, estimated_hours: 4,
        assignment_type: 'government', assigned_department: 'health_sanitation', verified_at: daysAgo(2),
      },
      {
        title: 'Illegal encroachment blocking footpath', category: 'encroachment', status: 'escalated',
        description: 'Permanent stalls have encroached the footpath forcing pedestrians onto the road.',
        sdg_tags: ['SDG11'], ...LOC.ahmedabad_mng, urgency_score: 5.2, severity_rating: 5,
        population_count: 0, is_time_sensitive: false, volunteers_needed: 0, estimated_hours: 6,
        assignment_type: 'government', assigned_department: 'encroachment',
      },
    ];

    for (const need of needs) {
      await db.collection('needs').add({
        ...base,
        created_at: now(),
        updated_at: now(),
        ...need,
      });
    }

    return NextResponse.json({
      seeded: true,
      message: force ? 'Demo collections wiped and re-seeded.' : 'Database seeded successfully.',
      counts: { ngos: ngos.length, volunteers: volunteers.length, needs: needs.length },
    });
  } catch (error: any) {
    console.error('Seed Error:', error);
    return NextResponse.json({ error: error.message, stack: error.stack }, { status: 500 });
  }
}
