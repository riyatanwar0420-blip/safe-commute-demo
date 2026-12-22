import { useState, useEffect, useMemo, useRef } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Clock,
  CheckCircle2,
  PhoneCall,
  Users,
  Radio,
  Car,
  MapPin,
  Search,
  RotateCcw,
  ArrowRight,
  AlertTriangle,
  FastForward,
  Navigation,
  UserCheck,
  Phone,
  Siren,
  X,
  Building2,
} from 'lucide-react';

const COUNTDOWN_SECONDS = 15;

const INITIAL_RIDERS = [
  {
    id: 'trip-1',
    empId: 'EMP-4821',
    name: 'Ananya Deshmukh',
    initials: 'AD',
    avatarTone: 'bg-slate-800 text-white',
    role: 'Senior Product Analyst',
    department: 'Enterprise Risk',
    hub: 'Gurugram',
    office: 'DLF Cyber City, Building 10',
    dropArea: 'Sector 56',
    dropAddress: 'Tower B, Kendriya Vihar Gate 2, Sector 56, Gurugram',
    routeSummary: 'DLF Cyber City → Sector 56',
    distanceKm: 14.2,
    shiftTime: '22:30 – 02:00',
    etaTime: '02:18 IST',
    cabNumber: 'HR-55-AN-4821',
    vehicleModel: 'Toyota Etios · Sedan',
    driverName: 'Rajesh Sharma',
    driverPhone: '+91 ••••• •1140',
    escortName: 'Suresh Yadav',
    escortId: 'GRD-GGM-204',
    riderPhoneMasked: '+91 ••••• •4812',
    emergencyContactName: 'Sunita Deshmukh',
    emergencyContactRelation: 'Mother',
    emergencyContactPhone: '+91 ••••• •9920',
    qrtUnit: 'QRT-GGM-04',
    qrtDistanceKm: 1.8,
    coords: '28.4274° N, 77.0972° E',
    geofenceMeters: 18,
    mapX: 74,
    mapY: 66,
    status: 'En Route',
  },
  {
    id: 'trip-2',
    empId: 'EMP-5190',
    name: 'Meera Nair',
    initials: 'MN',
    avatarTone: 'bg-indigo-900 text-white',
    role: 'Staff Site Reliability Engineer',
    department: 'Cloud Infrastructure',
    hub: 'Bengaluru',
    office: 'Manyata Tech Park, Block G2',
    dropArea: 'Indiranagar',
    dropAddress: '12th Main, HAL 2nd Stage, Indiranagar, Bengaluru',
    routeSummary: 'Manyata Tech Park → Indiranagar',
    distanceKm: 12.6,
    shiftTime: '23:00 – 02:30',
    etaTime: '02:24 IST',
    cabNumber: 'KA-01-MG-9034',
    vehicleModel: 'Maruti Ertiga · MUV',
    driverName: 'Manjunath Gowda',
    driverPhone: '+91 ••••• •6619',
    escortName: 'Prakash Shetty',
    escortId: 'GRD-BLR-118',
    riderPhoneMasked: '+91 ••••• •3371',
    emergencyContactName: 'Karthik Nair',
    emergencyContactRelation: 'Spouse',
    emergencyContactPhone: '+91 ••••• •4405',
    qrtUnit: 'QRT-BLR-02',
    qrtDistanceKm: 2.1,
    coords: '12.9719° N, 77.6412° E',
    geofenceMeters: 22,
    mapX: 54,
    mapY: 50,
    status: 'En Route',
  },
  {
    id: 'trip-3',
    empId: 'EMP-3944',
    name: 'Priya Malhotra',
    initials: 'PM',
    avatarTone: 'bg-sky-900 text-white',
    role: 'Finance Operations Lead',
    department: 'Global Treasury',
    hub: 'Gurugram',
    office: 'Golf Course Rd, Sector 54',
    dropArea: 'Sohna Road',
    dropAddress: 'Vipul Greens Gate 1, Sector 48, Gurugram',
    routeSummary: 'Sector 54 → Sohna Road',
    distanceKm: 11.4,
    shiftTime: '22:00 – 01:45',
    etaTime: '02:31 IST',
    cabNumber: 'HR-26-DK-7102',
    vehicleModel: 'Hyundai Xcent · Sedan',
    driverName: 'Vikram Singh',
    driverPhone: '+91 ••••• •2890',
    escortName: 'Ramesh Kumar',
    escortId: 'GRD-GGM-189',
    riderPhoneMasked: '+91 ••••• •5204',
    emergencyContactName: 'Nikhil Malhotra',
    emergencyContactRelation: 'Brother',
    emergencyContactPhone: '+91 ••••• •7712',
    qrtUnit: 'QRT-GGM-07',
    qrtDistanceKm: 2.4,
    coords: '28.4148° N, 77.0439° E',
    geofenceMeters: 15,
    mapX: 46,
    mapY: 78,
    status: 'Scheduled',
  },
  {
    id: 'trip-4',
    empId: 'EMP-6028',
    name: 'Kavya Subramanian',
    initials: 'KS',
    avatarTone: 'bg-teal-900 text-white',
    role: 'Data Science Manager',
    department: 'Fraud Analytics',
    hub: 'Bengaluru',
    office: 'Outer Ring Road, Bellandur',
    dropArea: 'Whitefield',
    dropAddress: 'Prestige Shantiniketan, Gate 3, Whitefield, Bengaluru',
    routeSummary: 'Bellandur ORR → Whitefield',
    distanceKm: 13.9,
    shiftTime: '23:00 – 02:30',
    etaTime: '02:40 IST',
    cabNumber: 'KA-53-AD-2218',
    vehicleModel: 'Toyota Innova · SUV',
    driverName: 'Santosh Reddy',
    driverPhone: '+91 ••••• •8031',
    escortName: 'Harish Babu',
    escortId: 'GRD-BLR-302',
    riderPhoneMasked: '+91 ••••• •6149',
    emergencyContactName: 'Lakshmi Subramanian',
    emergencyContactRelation: 'Mother',
    emergencyContactPhone: '+91 ••••• •3188',
    qrtUnit: 'QRT-BLR-09',
    qrtDistanceKm: 1.4,
    coords: '12.9896° N, 77.7284° E',
    geofenceMeters: 12,
    mapX: 82,
    mapY: 42,
    status: 'En Route',
  },
  {
    id: 'trip-5',
    empId: 'EMP-4475',
    name: 'Riya Chatterjee',
    initials: 'RC',
    avatarTone: 'bg-slate-700 text-white',
    role: 'Customer Escalation Lead',
    department: 'APAC Support',
    hub: 'Gurugram',
    office: 'DLF Cyber City, Building 8',
    dropArea: 'DLF Phase 4',
    dropAddress: 'Ridgewood Estate, Tower D, DLF Phase 4, Gurugram',
    routeSummary: 'Cyber City → DLF Phase 4',
    distanceKm: 7.8,
    shiftTime: '21:30 – 01:30',
    etaTime: '01:58 IST',
    cabNumber: 'HR-55-BQ-6490',
    vehicleModel: 'Maruti Dzire · Sedan',
    driverName: 'Deepak Verma',
    driverPhone: '+91 ••••• •5501',
    escortName: 'Mohan Lal',
    escortId: 'GRD-GGM-112',
    riderPhoneMasked: '+91 ••••• •2983',
    emergencyContactName: 'Arjun Chatterjee',
    emergencyContactRelation: 'Father',
    emergencyContactPhone: '+91 ••••• •6450',
    qrtUnit: 'QRT-GGM-01',
    qrtDistanceKm: 1.1,
    coords: '28.4682° N, 77.0819° E',
    geofenceMeters: 14,
    mapX: 52,
    mapY: 40,
    status: 'Safe Arrival Confirmed',
    confirmedAt: '01:57:42 IST',
  },
  {
    id: 'trip-6',
    empId: 'EMP-5712',
    name: 'Sneha Kulkarni',
    initials: 'SK',
    avatarTone: 'bg-stone-800 text-white',
    role: 'Security Operations Analyst',
    department: 'SOC Night Shift',
    hub: 'Bengaluru',
    office: 'Electronic City Phase 1',
    dropArea: 'Koramangala',
    dropAddress: '4th Block, 80 Feet Road, Koramangala, Bengaluru',
    routeSummary: 'Electronic City → Koramangala',
    distanceKm: 15.1,
    shiftTime: '22:00 – 02:00',
    etaTime: '02:29 IST',
    cabNumber: 'KA-03-NT-5510',
    vehicleModel: 'Hyundai Aura · Sedan',
    driverName: 'Naveen Kumar',
    driverPhone: '+91 ••••• •9102',
    escortName: 'Raju Naik',
    escortId: 'GRD-BLR-247',
    riderPhoneMasked: '+91 ••••• •7742',
    emergencyContactName: 'Rohan Kulkarni',
    emergencyContactRelation: 'Spouse',
    emergencyContactPhone: '+91 ••••• •5098',
    qrtUnit: 'QRT-BLR-06',
    qrtDistanceKm: 2.9,
    coords: '12.9352° N, 77.6245° E',
    geofenceMeters: 20,
    mapX: 46,
    mapY: 72,
    status: 'Scheduled',
  },
];

const INITIAL_AUDIT = [
  {
    id: 'log-1',
    time: '01:57:42 IST',
    riderName: 'Riya Chatterjee',
    hub: 'Gurugram',
    actor: 'Rider App',
    event: 'Doorstep Handshake confirmed safe arrival; cab HR-55-BQ-6490 released.',
    severity: 'success',
  },
  {
    id: 'log-2',
    time: '01:56:15 IST',
    riderName: 'Meera Nair',
    hub: 'Bengaluru',
    actor: 'Roster Engine',
    event: 'Escort verification passed (Prakash Shetty · GRD-BLR-118) before dispatch.',
    severity: 'info',
  },
  {
    id: 'log-3',
    time: '01:48:03 IST',
    riderName: 'Ananya Deshmukh',
    hub: 'Gurugram',
    actor: 'Geofence Monitor',
    event: 'Cab HR-55-AN-4821 departed DLF Cyber City, Building 10 with escort onboard.',
    severity: 'info',
  },
];

function getIstTimestamp() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss} IST`;
}

export default function App() {
  const [activeView, setActiveView] = useState('admin');
  const [riders, setRiders] = useState(INITIAL_RIDERS);
  const [selectedRiderId, setSelectedRiderId] = useState('trip-1');
  const [activeDropRiderId, setActiveDropRiderId] = useState(null);
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);

  // Escalation stage: 0 = inactive, 1 = IVR Call, 2 = Emergency Contact, 3 = Security Dispatch
  const [escalationStage, setEscalationStage] = useState(0);
  const [escalatedRiderId, setEscalatedRiderId] = useState(null);
  const [escalationTimes, setEscalationTimes] = useState({});

  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT);

  // Roster Filters
  const [hubFilter, setHubFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [mapHub, setMapHub] = useState('Gurugram');
  const [detailRiderId, setDetailRiderId] = useState(null);

  const escalationTimeoutsRef = useRef([]);

  const clearEscalationTimeouts = () => {
    escalationTimeoutsRef.current.forEach((id) => window.clearTimeout(id));
    escalationTimeoutsRef.current = [];
  };

  const addLog = (riderName, hub, actor, event, severity) => {
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        time: getIstTimestamp(),
        riderName,
        hub,
        actor,
        event,
        severity,
      },
      ...prev,
    ]);
  };

  const selectedRider = useMemo(
    () => riders.find((r) => r.id === selectedRiderId) ?? riders[0],
    [riders, selectedRiderId]
  );

  const escalatedRider = useMemo(
    () => (escalatedRiderId ? riders.find((r) => r.id === escalatedRiderId) ?? null : null),
    [riders, escalatedRiderId]
  );

  const detailRider = useMemo(
    () => (detailRiderId ? riders.find((r) => r.id === detailRiderId) ?? null : null),
    [riders, detailRiderId]
  );

  // Trigger the 3-step visual escalation workflow
  const triggerEscalation = (riderId, reason) => {
    const rider = riders.find((r) => r.id === riderId);
    if (!rider) return;

    clearEscalationTimeouts();
    setTimerRunning(false);
    setCountdown(0);
    setEscalatedRiderId(riderId);
    setSelectedRiderId(riderId);
    setMapHub(rider.hub);

    setRiders((prev) =>
      prev.map((r) => (r.id === riderId ? { ...r, status: 'Escalation Active' } : r))
    );

    const t1 = getIstTimestamp();
    setEscalationStage(1);
    setEscalationTimes({ step1: t1 });

    addLog(
      rider.name,
      rider.hub,
      reason === 'sos' ? 'Rider SOS' : 'Timer Expired',
      reason === 'sos'
        ? `Manual SOS triggered. Escalation started — placing automated IVR call to ${rider.riderPhoneMasked}.`
        : `15-second Doorstep Handshake expired without confirmation. Automated IVR call initiated to ${rider.riderPhoneMasked}.`,
      'critical'
    );

    // Step 2: Emergency Contact Alert after 2.6 seconds
    const timeout2 = window.setTimeout(() => {
      const t2 = getIstTimestamp();
      setEscalationStage(2);
      setEscalationTimes((prev) => ({ ...prev, step2: t2 }));
      addLog(
        rider.name,
        rider.hub,
        'Safety Engine',
        `No IVR response. SMS and live GPS link dispatched to ${rider.emergencyContactName} (${rider.emergencyContactRelation} · ${rider.emergencyContactPhone}).`,
        'critical'
      );
    }, 2600);

    // Step 3: Security Dispatch after 5.4 seconds
    const timeout3 = window.setTimeout(() => {
      const t3 = getIstTimestamp();
      setEscalationStage(3);
      setEscalationTimes((prev) => ({ ...prev, step3: t3 }));
      addLog(
        rider.name,
        rider.hub,
        'Command Center',
        `${rider.qrtUnit} dispatched (${rider.qrtDistanceKm} km away). Cab ${rider.cabNumber} tracking locked and hub lead notified.`,
        'critical'
      );
    }, 5400);

    escalationTimeoutsRef.current.push(timeout2, timeout3);
  };

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => clearEscalationTimeouts();
  }, []);

  // 15-second countdown interval
  useEffect(() => {
    if (!timerRunning || !activeDropRiderId) return;

    if (countdown <= 0) {
      triggerEscalation(activeDropRiderId, 'timeout');
      return;
    }

    const interval = window.setTimeout(() => {
      setCountdown((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearTimeout(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerRunning, countdown, activeDropRiderId]);

  const handleSimulateDropoff = (riderId) => {
    const rider = riders.find((r) => r.id === riderId);
    if (!rider) return;

    clearEscalationTimeouts();
    setEscalationStage(0);
    setEscalatedRiderId(null);
    setEscalationTimes({});

    setActiveDropRiderId(riderId);
    setSelectedRiderId(riderId);
    setMapHub(rider.hub);
    setCountdown(COUNTDOWN_SECONDS);
    setTimerRunning(true);

    setRiders((prev) =>
      prev.map((r) => {
        if (r.id === riderId) {
          return { ...r, status: 'Awaiting Confirmation', confirmedAt: undefined };
        }
        if (r.status === 'Awaiting Confirmation') {
          return { ...r, status: 'En Route' };
        }
        return r;
      })
    );

    addLog(
      rider.name,
      rider.hub,
      'Geofence Monitor',
      `Cab ${rider.cabNumber} halted ${rider.geofenceMeters}m from drop point. 15-second Doorstep Handshake started.`,
      'warning'
    );

    setActiveView('rider');
  };

  const handleConfirmSafeArrival = (riderId) => {
    const rider = riders.find((r) => r.id === riderId);
    if (!rider) return;

    clearEscalationTimeouts();
    const confirmedAt = getIstTimestamp();
    setTimerRunning(false);
    setCountdown(COUNTDOWN_SECONDS);
    if (activeDropRiderId === riderId) {
      setActiveDropRiderId(null);
    }
    if (escalatedRiderId === riderId) {
      setEscalatedRiderId(null);
      setEscalationStage(0);
      setEscalationTimes({});
    }

    setRiders((prev) =>
      prev.map((r) =>
        r.id === riderId
          ? { ...r, status: 'Safe Arrival Confirmed', confirmedAt }
          : r
      )
    );

    addLog(
      rider.name,
      rider.hub,
      'Rider App',
      `Safe arrival confirmed at doorstep. Cab ${rider.cabNumber} and escort ${rider.escortId} released.`,
      'success'
    );
  };

  const handleResolveEscalation = () => {
    if (!escalatedRiderId) return;
    const rider = riders.find((r) => r.id === escalatedRiderId);
    if (!rider) return;

    clearEscalationTimeouts();
    const resolvedAt = getIstTimestamp();
    setRiders((prev) =>
      prev.map((r) =>
        r.id === escalatedRiderId
          ? { ...r, status: 'Safe Arrival Confirmed', confirmedAt: resolvedAt }
          : r
      )
    );
    setEscalationStage(0);
    setEscalatedRiderId(null);
    setEscalationTimes({});
    setActiveDropRiderId(null);
    setTimerRunning(false);
    setCountdown(COUNTDOWN_SECONDS);

    addLog(
      rider.name,
      rider.hub,
      'Command Center',
      `Incident verified and closed. Rider confirmed safe inside residence; ${rider.qrtUnit} stood down.`,
      'success'
    );
  };

  const handleResetDemo = () => {
    clearEscalationTimeouts();
    setRiders(INITIAL_RIDERS);
    setSelectedRiderId('trip-1');
    setActiveDropRiderId(null);
    setCountdown(COUNTDOWN_SECONDS);
    setTimerRunning(false);
    setEscalationStage(0);
    setEscalatedRiderId(null);
    setEscalationTimes({});
    setAuditLogs(INITIAL_AUDIT);
    setHubFilter('All');
    setStatusFilter('All');
    setSearchQuery('');
    setDetailRiderId(null);
    setActiveView('admin');
  };

  const handleFastForward = () => {
    if (timerRunning && countdown > 3) {
      setCountdown(3);
    }
  };

  const filteredRiders = useMemo(() => {
    return riders.filter((r) => {
      if (hubFilter !== 'All' && r.hub !== hubFilter) return false;
      if (statusFilter !== 'All' && r.status !== statusFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          r.name.toLowerCase().includes(q) ||
          r.empId.toLowerCase().includes(q) ||
          r.routeSummary.toLowerCase().includes(q) ||
          r.cabNumber.toLowerCase().includes(q) ||
          r.escortName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [riders, hubFilter, statusFilter, searchQuery]);

  const metrics = useMemo(() => {
    const activeTrips = riders.length;
    const confirmed = riders.filter((r) => r.status === 'Safe Arrival Confirmed').length;
    const awaiting = riders.filter((r) => r.status === 'Awaiting Confirmation').length;
    const escalated = riders.filter((r) => r.status === 'Escalation Active').length;
    return { activeTrips, confirmed, awaiting, escalated };
  }, [riders]);

  // Countdown SVG ring math
  const ringRadius = 78;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringProgress = countdown / COUNTDOWN_SECONDS;
  const ringDashOffset = ringCircumference * (1 - ringProgress);

  const countdownStroke =
    countdown <= 4
      ? '#DC2626'
      : countdown <= 8
        ? '#D97706'
        : '#0F172A';

  const statusTextColor = (status) => {
    switch (status) {
      case 'Safe Arrival Confirmed':
        return 'text-emerald-700';
      case 'Awaiting Confirmation':
        return 'text-amber-700';
      case 'Escalation Active':
        return 'text-red-700';
      case 'En Route':
        return 'text-sky-800';
      default:
        return 'text-slate-600';
    }
  };

  const renderStatusIcon = (status) => {
    switch (status) {
      case 'Safe Arrival Confirmed':
        return <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />;
      case 'Awaiting Confirmation':
        return <Clock className="h-4 w-4 text-amber-600 shrink-0" />;
      case 'Escalation Active':
        return <AlertTriangle className="h-4 w-4 text-red-600 shrink-0" />;
      case 'En Route':
        return <Navigation className="h-4 w-4 text-sky-700 shrink-0" />;
      default:
        return <Car className="h-4 w-4 text-slate-400 shrink-0" />;
    }
  };

  const mapHubRiders = useMemo(
    () => riders.filter((r) => r.hub === mapHub),
    [riders, mapHub]
  );

  const activeEscalationStepLabel =
    escalationStage === 1
      ? 'Step 1 of 3 · Placing Automated IVR Call'
      : escalationStage === 2
        ? 'Step 2 of 3 · Alerting Emergency Contact'
        : 'Step 3 of 3 · Security Patrol Dispatched';

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-slate-900 flex flex-col">
      {/* Top Bar Contract: 3 zones — wordmark, 3 single-line nav links, 1 primary action */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
        <div className="max-w-[1380px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setActiveView('admin')}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 rounded"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            SafeCommute
          </button>

          <nav
            aria-label="Primary Views"
            className="flex items-center gap-6 md:gap-8 overflow-x-auto no-scrollbar"
          >
            {[
              { id: 'admin', label: 'Admin Roster' },
              {
                id: 'rider',
                label: timerRunning ? `Rider App (${countdown}s)` : 'Rider App',
              },
              {
                id: 'command',
                label: escalationStage > 0 ? 'Command Center (!)' : 'Command Center',
              },
            ].map((tab) => {
              const isActive = activeView === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveView(tab.id)}
                  className={`relative py-5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 rounded ${
                    isActive
                      ? 'text-slate-950'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <span className={tab.id === 'rider' && timerRunning ? 'tabular-nums' : ''}>
                    {tab.label}
                  </span>
                  {isActive && (
                    <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-slate-900" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Demo
            </button>
          </div>
        </div>
      </header>

      {/* Global Escalation Alarm Banner — triggered automatically when 15s timer expires */}
      {escalationStage > 0 && escalatedRider && (
        <div
          role="alert"
          aria-live="assertive"
          className="bg-red-700 text-white border-b border-red-800"
        >
          <div className="max-w-[1380px] mx-auto px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3 min-w-0">
              <Siren className="h-5 w-5 shrink-0 mt-0.5 sm:mt-0 text-white" />
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-snug">
                  Doorstep Handshake Escalation Active — {escalatedRider.name} ({escalatedRider.cabNumber})
                </p>
                <p className="text-xs text-red-100 mt-0.5 tabular-nums">
                  {activeEscalationStepLabel} · {escalatedRider.hub} ({escalatedRider.dropArea}) · Emergency Contact: {escalatedRider.emergencyContactName}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              {activeView !== 'command' && (
                <button
                  type="button"
                  onClick={() => setActiveView('command')}
                  className="px-3.5 py-2 text-xs font-semibold bg-red-800 hover:bg-red-900 text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open Command Center
                </button>
              )}
              <button
                type="button"
                onClick={handleResetDemo}
                className="px-3.5 py-2 text-xs font-semibold bg-white text-red-800 hover:bg-red-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reset Demo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Workspace */}
      <main className="flex-1 max-w-[1380px] w-full mx-auto px-6 py-8">
        {/* VIEW 1: ADMIN PRE-SCHEDULED ROSTER */}
        {activeView === 'admin' && (
          <div className="space-y-8">
            {/* Section Title & Subtitle */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
                  Admin Pre-Scheduled Roster
                </h1>
                <p className="text-sm text-slate-600 mt-1.5">
                  Night Shift Drop · 22 Dec 2026 · Gurugram &amp; Bengaluru Hubs · Mandatory escort verification active after 20:00 IST
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => handleSimulateDropoff(selectedRider.id)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Simulate Drop-off
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Clean KPI Strip with Hairline Dividers */}
            <section
              aria-label="Shift Summary Metrics"
              className="grid grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-lg divide-y lg:divide-y-0 lg:divide-x divide-slate-200"
            >
              <div className="p-5">
                <p className="text-xs font-medium text-slate-500">Scheduled Night Drops</p>
                <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
                  {metrics.activeTrips}
                </p>
                <p className="text-xs text-slate-500 mt-1">3 Gurugram · 3 Bengaluru</p>
              </div>
              <div className="p-5">
                <p className="text-xs font-medium text-slate-500">Escort Compliance</p>
                <p className="text-2xl font-bold text-emerald-700 mt-1 tabular-nums">
                  100%
                </p>
                <p className="text-xs text-slate-500 mt-1">Verified security guards onboard</p>
              </div>
              <div className="p-5">
                <p className="text-xs font-medium text-slate-500">Safe Arrivals Confirmed</p>
                <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
                  {metrics.confirmed}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {metrics.awaiting > 0
                    ? `${metrics.awaiting} awaiting handshake`
                    : 'Doorstep handshake verified'}
                </p>
              </div>
              <div className="p-5">
                <p className="text-xs font-medium text-slate-500">Active Escalations</p>
                <p
                  className={`text-2xl font-bold mt-1 tabular-nums ${
                    metrics.escalated > 0 ? 'text-red-700' : 'text-slate-900'
                  }`}
                >
                  {metrics.escalated}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {metrics.escalated > 0
                    ? 'QRT escalation active'
                    : 'All corridors nominal'}
                </p>
              </div>
            </section>

            {/* Filter & Search Toolbar */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  {/* Hub Segmented Filter */}
                  <div className="inline-flex items-center p-1 bg-slate-100 rounded-md">
                    {['All', 'Gurugram', 'Bengaluru'].map((hub) => (
                      <button
                        key={hub}
                        type="button"
                        onClick={() => setHubFilter(hub)}
                        className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          hubFilter === hub
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {hub === 'All' ? 'All Hubs' : hub}
                      </button>
                    ))}
                  </div>

                  {/* Status Select */}
                  <select
                    aria-label="Filter by trip status"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="h-8.5 px-3 text-xs font-medium bg-white border border-slate-200 rounded-md text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="En Route">En Route</option>
                    <option value="Awaiting Confirmation">Awaiting Confirmation</option>
                    <option value="Safe Arrival Confirmed">Safe Arrival Confirmed</option>
                    <option value="Escalation Active">Escalation Active</option>
                  </select>
                </div>

                {/* Search Input */}
                <div className="relative w-full lg:w-72">
                  <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search rider, ID, cab, or route"
                    className="w-full h-9 pl-9 pr-3 text-xs bg-slate-50 border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                  />
                </div>
              </div>

              {/* High-Density Enterprise Roster Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-500">
                      <th className="py-3 px-4 whitespace-nowrap">Employee</th>
                      <th className="py-3 px-4 whitespace-nowrap">Hub &amp; Route</th>
                      <th className="py-3 px-4 whitespace-nowrap">Cab &amp; Escort Guard</th>
                      <th className="py-3 px-4 whitespace-nowrap text-right">ETA / Distance</th>
                      <th className="py-3 px-4 whitespace-nowrap">Status</th>
                      <th className="py-3 px-4 whitespace-nowrap text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {filteredRiders.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-12 px-4 text-center">
                          <p className="text-sm font-medium text-slate-900">
                            No matching riders found
                          </p>
                          <p className="text-xs text-slate-500 mt-1">
                            Try adjusting the hub filter, status filter, or search term.
                          </p>
                        </td>
                      </tr>
                    ) : (
                      filteredRiders.map((rider) => {
                        const isAwaiting = rider.status === 'Awaiting Confirmation';
                        const isEscalated = rider.status === 'Escalation Active';
                        const isSafe = rider.status === 'Safe Arrival Confirmed';
                        return (
                          <tr
                            key={rider.id}
                            className={`transition-colors ${
                              isEscalated
                                ? 'bg-red-50/60 hover:bg-red-50'
                                : isAwaiting
                                  ? 'bg-amber-50/50 hover:bg-amber-50'
                                  : 'hover:bg-slate-50/80'
                            }`}
                          >
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-3">
                                <span
                                  className={`h-8 w-8 rounded-full text-xs font-semibold inline-flex items-center justify-center shrink-0 ${rider.avatarTone}`}
                                >
                                  {rider.initials}
                                </span>
                                <div className="min-w-0">
                                  <button
                                    type="button"
                                    onClick={() => setDetailRiderId(rider.id)}
                                    className="font-semibold text-slate-900 hover:underline text-left truncate block cursor-pointer"
                                  >
                                    {rider.name}
                                  </button>
                                  <p className="text-xs text-slate-500 tabular-nums">
                                    {rider.empId} · {rider.department}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-4">
                              <p className="font-medium text-slate-900 whitespace-nowrap">
                                {rider.routeSummary}
                              </p>
                              <p className="text-xs text-slate-500 whitespace-nowrap">
                                {rider.hub} · Shift {rider.shiftTime}
                              </p>
                            </td>
                            <td className="py-3.5 px-4">
                              <p className="font-mono text-xs font-medium text-slate-900 tabular-nums whitespace-nowrap">
                                {rider.cabNumber}
                              </p>
                              <p className="text-xs text-slate-500 whitespace-nowrap">
                                {rider.escortName} · {rider.escortId}
                              </p>
                            </td>
                            <td className="py-3.5 px-4 text-right tabular-nums whitespace-nowrap">
                              <p className="font-medium text-slate-900">{rider.etaTime}</p>
                              <p className="text-xs text-slate-500">
                                {rider.distanceKm.toFixed(1)} km
                              </p>
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5 text-xs font-semibold">
                                {renderStatusIcon(rider.status)}
                                <span className={statusTextColor(rider.status)}>
                                  {rider.status}
                                  {isAwaiting && activeDropRiderId === rider.id && (
                                    <span className="ml-1 font-mono tabular-nums">
                                      ({countdown}s)
                                    </span>
                                  )}
                                </span>
                              </div>
                              {isSafe && rider.confirmedAt && (
                                <p className="text-[11px] text-slate-500 tabular-nums mt-0.5 pl-5.5">
                                  {rider.confirmedAt}
                                </p>
                              )}
                            </td>
                            <td className="py-3.5 px-4 text-right whitespace-nowrap">
                              {isAwaiting ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedRiderId(rider.id);
                                    setActiveView('rider');
                                  }}
                                  className="px-3.5 py-2 text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                >
                                  View Timer
                                </button>
                              ) : isEscalated ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedRiderId(rider.id);
                                    setActiveView('command');
                                  }}
                                  className="px-3.5 py-2 text-xs font-semibold bg-red-700 hover:bg-red-800 text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                >
                                  View Alert
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleSimulateDropoff(rider.id)}
                                  className="px-3.5 py-2 text-xs font-semibold border border-slate-300 bg-white hover:bg-slate-900 hover:text-white hover:border-slate-900 text-slate-900 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                >
                                  Simulate Drop-off
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Selected Manifest Detail Strip */}
            {detailRider && (
              <section
                aria-label="Trip Manifest Details"
                className="bg-white border border-slate-200 rounded-lg p-6"
              >
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      Trip Manifest · {detailRider.name} ({detailRider.empId})
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      {detailRider.role} · {detailRider.office} → {detailRider.dropAddress}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDetailRiderId(null)}
                    className="p-1.5 text-slate-500 hover:text-slate-900 rounded-md hover:bg-slate-100 cursor-pointer"
                    aria-label="Close manifest details"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-5 text-sm">
                  <div>
                    <p className="text-xs font-medium text-slate-500">Assigned Driver</p>
                    <p className="font-semibold text-slate-900 mt-1">{detailRider.driverName}</p>
                    <p className="text-xs text-slate-500 font-mono tabular-nums mt-0.5">
                      {detailRider.vehicleModel} · {detailRider.driverPhone}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Mandatory Escort Guard</p>
                    <p className="font-semibold text-slate-900 mt-1">{detailRider.escortName}</p>
                    <p className="text-xs text-slate-500 font-mono tabular-nums mt-0.5">
                      {detailRider.escortId} · Verified before departure
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Emergency Contact</p>
                    <p className="font-semibold text-slate-900 mt-1">
                      {detailRider.emergencyContactName} ({detailRider.emergencyContactRelation})
                    </p>
                    <p className="text-xs text-slate-500 font-mono tabular-nums mt-0.5">
                      {detailRider.emergencyContactPhone}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Geofence &amp; QRT Unit</p>
                    <p className="font-semibold text-slate-900 mt-1">{detailRider.qrtUnit}</p>
                    <p className="text-xs text-slate-500 font-mono tabular-nums mt-0.5">
                      50m trigger radius · {detailRider.qrtDistanceKm} km away
                    </p>
                  </div>
                </div>
              </section>
            )}
          </div>
        )}

        {/* VIEW 2: FEMALE RIDER MOBILE APP */}
        {activeView === 'rider' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Contextual Control Panel */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
                  Female Rider Mobile App
                </h1>
                <p className="text-sm text-slate-600 mt-1.5 max-w-xl leading-relaxed">
                  When a night-shift cab halts inside the 50m home geofence, the Doorstep Handshake opens a 15-second confirmation window. If unconfirmed, escalation triggers automatically across IVR, emergency contact, and security dispatch.
                </p>
              </div>

              {/* Active Rider Selector */}
              <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="rider-select"
                    className="text-xs font-semibold text-slate-700"
                  >
                    Active Demo Rider
                  </label>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {selectedRider.hub} · {selectedRider.cabNumber}
                  </span>
                </div>
                <select
                  id="rider-select"
                  value={selectedRider.id}
                  onChange={(e) => {
                    const next = riders.find((r) => r.id === e.target.value);
                    setSelectedRiderId(e.target.value);
                    if (next) setMapHub(next.hub);
                  }}
                  className="w-full h-10 px-3 text-sm font-medium bg-slate-50 border border-slate-200 rounded-md text-slate-900 focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                >
                  {riders.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} — {r.routeSummary} ({r.status})
                    </option>
                  ))}
                </select>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {selectedRider.status !== 'Awaiting Confirmation' && (
                    <button
                      type="button"
                      onClick={() => handleSimulateDropoff(selectedRider.id)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
                    >
                      <Car className="h-4 w-4" />
                      Simulate Drop-off
                    </button>
                  )}

                  {timerRunning && activeDropRiderId === selectedRider.id && (
                    <>
                      <button
                        type="button"
                        onClick={handleFastForward}
                        disabled={countdown <= 3}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 disabled:opacity-50 rounded-md transition-colors cursor-pointer"
                      >
                        <FastForward className="h-4 w-4" />
                        Skip to 3s Left
                      </button>
                      <button
                        type="button"
                        onClick={() => handleConfirmSafeArrival(selectedRider.id)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 text-white rounded-md transition-colors cursor-pointer"
                      >
                        <ShieldCheck className="h-4 w-4" />
                        Confirm Safe Arrival
                      </button>
                    </>
                  )}

                  {selectedRider.status === 'Escalation Active' && (
                    <button
                      type="button"
                      onClick={() => setActiveView('command')}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold bg-red-700 hover:bg-red-800 text-white rounded-md transition-colors cursor-pointer"
                    >
                      <Radio className="h-4 w-4" />
                      Inspect Escalation
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleResetDemo}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 rounded-md transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset Demo
                  </button>
                </div>
              </div>

              {/* Three-Step Escalation Specification */}
              <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
                <div className="px-5 py-3.5">
                  <h2 className="text-sm font-bold text-slate-900">
                    Automatic Escalation Policy
                  </h2>
                </div>
                <div className="px-5 py-3.5 flex items-start gap-3.5">
                  <span className="font-mono text-xs font-semibold text-slate-500 pt-0.5 tabular-nums">
                    01
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Automated IVR Call (T+0s after expiry)
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      System dials {selectedRider.riderPhoneMasked} asking rider to press 1 to confirm safety.
                    </p>
                  </div>
                </div>
                <div className="px-5 py-3.5 flex items-start gap-3.5">
                  <span className="font-mono text-xs font-semibold text-slate-500 pt-0.5 tabular-nums">
                    02
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Emergency Contact Alert (T+3s)
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Sends SMS and live cab GPS pin to {selectedRider.emergencyContactName} ({selectedRider.emergencyContactRelation}).
                    </p>
                  </div>
                </div>
                <div className="px-5 py-3.5 flex items-start gap-3.5">
                  <span className="font-mono text-xs font-semibold text-slate-500 pt-0.5 tabular-nums">
                    03
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      24x7 Security Dispatch (T+6s)
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Dispatches nearest Quick Response Team ({selectedRider.qrtUnit} · {selectedRider.qrtDistanceKm} km away) and locks cab telemetry.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Realistic Mobile Device Preview */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-[390px] bg-slate-950 rounded-[40px] p-3 shadow-xl border border-slate-800">
                <div className="bg-white rounded-[30px] overflow-hidden flex flex-col min-h-[680px]">
                  {/* Mobile Status Bar */}
                  <div className="px-6 pt-3.5 pb-2 flex items-center justify-between text-[11px] font-semibold text-slate-700 tabular-nums">
                    <span>02:18</span>
                    <div className="w-20 h-4 bg-slate-950 rounded-full" aria-hidden="true" />
                    <span>5G · 88%</span>
                  </div>

                  {/* Mobile App Header */}
                  <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-slate-500">Doorstep Handshake</p>
                      <p className="text-sm font-bold text-slate-900">{selectedRider.name}</p>
                    </div>
                    <span className="text-[11px] font-mono font-medium text-slate-600 tabular-nums">
                      {selectedRider.cabNumber}
                    </span>
                  </div>

                  {/* Mobile App Dynamic Body */}
                  <div className="flex-1 px-5 py-6 flex flex-col justify-between">
                    {/* STATE: AWAITING CONFIRMATION (15-second Countdown) */}
                    {selectedRider.status === 'Awaiting Confirmation' &&
                    activeDropRiderId === selectedRider.id ? (
                      <>
                        <div className="text-center space-y-2">
                          <p
                            className={`text-xs font-semibold ${
                              countdown <= 4
                                ? 'text-red-700'
                                : countdown <= 8
                                  ? 'text-amber-700'
                                  : 'text-slate-600'
                            }`}
                          >
                            Geofence matched · {selectedRider.geofenceMeters}m from drop gate
                          </p>
                          <h2 className="text-xl font-bold text-slate-900">
                            Confirm You Are Safely Inside
                          </h2>
                          <p className="text-xs text-slate-500 leading-relaxed max-w-[270px] mx-auto">
                            {selectedRider.dropAddress}
                          </p>
                        </div>

                        {/* Circular 15-second Countdown Ring */}
                        <div className="flex items-center justify-center my-4">
                          <div className="relative h-48 w-48 flex items-center justify-center">
                            <svg
                              className="h-48 w-48 -rotate-90"
                              viewBox="0 0 180 180"
                              aria-hidden="true"
                            >
                              <circle
                                cx="90"
                                cy="90"
                                r={ringRadius}
                                fill="none"
                                stroke="#E2E8F0"
                                strokeWidth="10"
                              />
                              <circle
                                cx="90"
                                cy="90"
                                r={ringRadius}
                                fill="none"
                                stroke={countdownStroke}
                                strokeWidth="10"
                                strokeLinecap="round"
                                strokeDasharray={ringCircumference}
                                strokeDashoffset={ringDashOffset}
                                className="transition-[stroke-dashoffset,stroke] duration-500 ease-linear"
                              />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                              <span
                                className={`font-mono text-5xl font-bold tabular-nums leading-none ${
                                  countdown <= 4
                                    ? 'text-red-700'
                                    : countdown <= 8
                                      ? 'text-amber-700'
                                      : 'text-slate-900'
                                }`}
                              >
                                {countdown}
                              </span>
                              <span className="text-[11px] font-medium text-slate-500 mt-1.5">
                                seconds remaining
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Cab waiting info */}
                        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs text-slate-600 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-slate-900">Cab &amp; Escort Waiting</span>
                            <span className="font-mono text-slate-500 tabular-nums">{selectedRider.escortId}</span>
                          </div>
                          <p>
                            {selectedRider.driverName} · Escort: {selectedRider.escortName}
                          </p>
                        </div>

                        {/* Mobile Primary CTAs */}
                        <div className="space-y-2.5 pt-4">
                          <button
                            type="button"
                            onClick={() => handleConfirmSafeArrival(selectedRider.id)}
                            className="w-full py-3.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                          >
                            <ShieldCheck className="h-5 w-5" />
                            Confirm Safe Arrival
                          </button>
                          <button
                            type="button"
                            onClick={() => triggerEscalation(selectedRider.id, 'sos')}
                            className="w-full py-2.5 px-4 text-xs font-semibold text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          >
                            I need help — trigger immediate SOS
                          </button>
                        </div>
                      </>
                    ) : selectedRider.status === 'Escalation Active' ? (
                      /* STATE: ESCALATION ACTIVE */
                      <>
                        <div className="text-center space-y-2">
                          <div className="h-14 w-14 rounded-full bg-red-100 text-red-700 mx-auto flex items-center justify-center">
                            <Siren className="h-7 w-7" />
                          </div>
                          <h2 className="text-xl font-bold text-red-800">
                            Safety Escalation Triggered
                          </h2>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            No confirmation was received within 15 seconds. Automated response is running.
                          </p>
                        </div>

                        <div className="space-y-3 my-4">
                          {[
                            {
                              step: 1,
                              title: 'Automated IVR Call',
                              detail: `Dialing ${selectedRider.riderPhoneMasked}`,
                              time: escalationTimes.step1,
                            },
                            {
                              step: 2,
                              title: 'Emergency Contact Alert',
                              detail: `${selectedRider.emergencyContactName} (${selectedRider.emergencyContactRelation})`,
                              time: escalationTimes.step2,
                            },
                            {
                              step: 3,
                              title: 'Security Dispatch',
                              detail: `${selectedRider.qrtUnit} · ${selectedRider.qrtDistanceKm} km away`,
                              time: escalationTimes.step3,
                            },
                          ].map((item) => {
                            const done = escalationStage >= item.step;
                            return (
                              <div
                                key={item.step}
                                className={`p-3.5 rounded-lg border flex items-start justify-between gap-3 ${
                                  done
                                    ? 'bg-red-50 border-red-200'
                                    : 'bg-slate-50 border-slate-200 opacity-60'
                                }`}
                              >
                                <div className="min-w-0">
                                  <p className="text-xs font-bold text-slate-900">
                                    {item.step}. {item.title}
                                  </p>
                                  <p className="text-[11px] text-slate-600 mt-0.5 truncate">
                                    {item.detail}
                                  </p>
                                </div>
                                <span
                                  className={`text-[11px] font-mono font-semibold whitespace-nowrap tabular-nums ${
                                    done ? 'text-red-700' : 'text-slate-400'
                                  }`}
                                >
                                  {done ? item.time ?? 'Active' : 'Queued'}
                                </span>
                              </div>
                            );
                          })}
                        </div>

                        <div className="space-y-2.5">
                          <button
                            type="button"
                            onClick={handleResolveEscalation}
                            className="w-full py-3.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <CheckCircle2 className="h-5 w-5" />
                            I Am Safe — Cancel Alert
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveView('command')}
                            className="w-full py-2.5 px-4 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                          >
                            View in 24x7 Command Center
                          </button>
                        </div>
                      </>
                    ) : selectedRider.status === 'Safe Arrival Confirmed' ? (
                      /* STATE: SAFE ARRIVAL CONFIRMED */
                      <>
                        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 py-8">
                          <div className="h-16 w-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                            <ShieldCheck className="h-9 w-9" />
                          </div>
                          <h2 className="text-xl font-bold text-slate-900">
                            Safe Arrival Confirmed
                          </h2>
                          <p className="text-xs text-slate-600 max-w-[260px] leading-relaxed">
                            Doorstep Handshake completed at{' '}
                            <span className="font-mono font-semibold text-slate-900 tabular-nums">
                              {selectedRider.confirmedAt ?? '02:18:10 IST'}
                            </span>
                            . Your cab and security escort have been released.
                          </p>
                          <div className="w-full mt-4 bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-left text-xs space-y-1.5">
                            <div className="flex justify-between">
                              <span className="text-slate-500">Drop Location</span>
                              <span className="font-medium text-slate-900">{selectedRider.dropArea}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">Cab Released</span>
                              <span className="font-mono text-slate-900 tabular-nums">{selectedRider.cabNumber}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">Escort</span>
                              <span className="text-slate-900">{selectedRider.escortName}</span>
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleSimulateDropoff(selectedRider.id)}
                          className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                        >
                          Replay Drop-off Timer
                        </button>
                      </>
                    ) : (
                      /* STATE: EN ROUTE / SCHEDULED */
                      <>
                        <div className="space-y-5">
                          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-semibold text-slate-900">
                                {selectedRider.status}
                              </span>
                              <span className="font-mono text-slate-500 tabular-nums">
                                ETA {selectedRider.etaTime}
                              </span>
                            </div>
                            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                              <div
                                className={`h-full bg-slate-900 rounded-full ${
                                  selectedRider.status === 'En Route' ? 'w-3/4' : 'w-1/4'
                                }`}
                              />
                            </div>
                            <div className="flex items-center justify-between text-[11px] text-slate-500">
                              <span className="truncate max-w-[130px]">{selectedRider.office.split(',')[0]}</span>
                              <span className="font-medium text-slate-900">{selectedRider.dropArea}</span>
                            </div>
                          </div>

                          <div className="space-y-3 text-xs">
                            <div className="flex items-center justify-between py-2.5 border-b border-slate-100">
                              <span className="text-slate-500">Vehicle</span>
                              <span className="font-semibold text-slate-900">
                                {selectedRider.vehicleModel}
                              </span>
                            </div>
                            <div className="flex items-center justify-between py-2.5 border-b border-slate-100">
                              <span className="text-slate-500">Driver</span>
                              <span className="font-semibold text-slate-900">
                                {selectedRider.driverName}
                              </span>
                            </div>
                            <div className="flex items-center justify-between py-2.5 border-b border-slate-100">
                              <span className="text-slate-500">Verified Escort</span>
                              <span className="font-semibold text-slate-900">
                                {selectedRider.escortName} ({selectedRider.escortId})
                              </span>
                            </div>
                            <div className="flex items-center justify-between py-2.5">
                              <span className="text-slate-500">Emergency Contact</span>
                              <span className="font-semibold text-slate-900">
                                {selectedRider.emergencyContactName}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3 pt-6">
                          <p className="text-xs text-slate-500 text-center">
                            Simulate reaching the home geofence to launch the 15-second confirmation timer.
                          </p>
                          <button
                            type="button"
                            onClick={() => handleSimulateDropoff(selectedRider.id)}
                            className="w-full py-3.5 px-4 bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <MapPin className="h-4 w-4" />
                            Arrive &amp; Start 15s Timer
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: 24x7 SAFETY COMMAND CENTER */}
        {activeView === 'command' && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
                  24x7 Safety Command Center
                </h1>
                <p className="text-sm text-slate-600 mt-1.5">
                  Real-time Doorstep Handshake monitoring, automatic escalation sequence, and hub corridor dispatch across Gurugram and Bengaluru.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {escalationStage > 0 ? (
                  <button
                    type="button"
                    onClick={handleResolveEscalation}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Mark Rider Safe
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSimulateDropoff(selectedRider.id)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Simulate Drop-off
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* 3-Step Visual Escalation Pipeline */}
            <section
              aria-label="Automatic Escalation Pipeline"
              className={`bg-white border rounded-lg p-6 ${
                escalationStage > 0 ? 'border-red-300' : 'border-slate-200'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-slate-200">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Automatic Escalation Sequence
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {escalatedRider
                      ? `Triggered for ${escalatedRider.name} · ${escalatedRider.cabNumber} · ${escalatedRider.dropAddress}`
                      : 'Standby — activates automatically if a rider does not confirm safe arrival within 15 seconds.'}
                  </p>
                </div>
                <span
                  className={`text-xs font-semibold tabular-nums ${
                    escalationStage > 0 ? 'text-red-700' : 'text-emerald-700'
                  }`}
                >
                  {escalationStage > 0
                    ? `Active · Stage ${escalationStage} of 3`
                    : 'All Riders Nominal'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-5">
                {[
                  {
                    step: 1,
                    title: '01. Automated IVR Call',
                    timing: 'T+0s after expiry',
                    icon: PhoneCall,
                    description: escalatedRider
                      ? `Automated voice call dispatched to ${escalatedRider.name} at ${escalatedRider.riderPhoneMasked}.`
                      : `Places automated voice call to rider phone asking for keypress safety verification.`,
                    timestamp: escalationTimes.step1,
                  },
                  {
                    step: 2,
                    title: '02. Emergency Contact Alert',
                    timing: 'T+3s if unanswered',
                    icon: Phone,
                    description: escalatedRider
                      ? `SMS and live GPS link sent to ${escalatedRider.emergencyContactName} (${escalatedRider.emergencyContactRelation} · ${escalatedRider.emergencyContactPhone}).`
                      : `Transmits cab details, escort ID, and live GPS location to registered emergency contact.`,
                    timestamp: escalationTimes.step2,
                  },
                  {
                    step: 3,
                    title: '03. Security Dispatch',
                    timing: 'T+6s escalation',
                    icon: ShieldAlert,
                    description: escalatedRider
                      ? `${escalatedRider.qrtUnit} dispatched (${escalatedRider.qrtDistanceKm} km away). Cab ${escalatedRider.cabNumber} locked on priority watch.`
                      : `Dispatches nearest Quick Response Team patrol unit and alerts the 24x7 hub security lead.`,
                    timestamp: escalationTimes.step3,
                  },
                ].map((stage) => {
                  const Icon = stage.icon;
                  const isTriggered = escalationStage >= stage.step;
                  const isCurrent = escalationStage === stage.step;
                  return (
                    <div
                      key={stage.step}
                      className={`p-4 rounded-lg border transition-colors ${
                        isTriggered
                          ? 'bg-red-50/80 border-red-300'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <Icon
                            className={`h-5 w-5 shrink-0 ${
                              isTriggered ? 'text-red-700' : 'text-slate-400'
                            }`}
                          />
                          <div>
                            <h3 className="text-sm font-bold text-slate-900">
                              {stage.title}
                            </h3>
                            <p className="text-[11px] text-slate-500 tabular-nums">
                              {stage.timing}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`text-[11px] font-semibold font-mono tabular-nums whitespace-nowrap ${
                            isTriggered ? 'text-red-700' : 'text-slate-500'
                          }`}
                        >
                          {isTriggered
                            ? isCurrent && stage.step < 3
                              ? 'Active'
                              : 'Sent'
                            : 'Standby'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                        {stage.description}
                      </p>
                      <p className="text-[11px] font-mono text-slate-500 mt-3 tabular-nums">
                        {stage.timestamp ? `Logged at ${stage.timestamp}` : 'Awaiting trigger'}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Corridor Schematic Map + Active Fleet List */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Inline SVG Corridor Schematic */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg flex flex-col overflow-hidden">
                <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-slate-500" />
                    <h2 className="text-sm font-bold text-slate-900">
                      {mapHub} Night Corridor Schematic
                    </h2>
                  </div>
                  <div className="inline-flex items-center p-1 bg-slate-100 rounded-md">
                    {['Gurugram', 'Bengaluru'].map((hub) => (
                      <button
                        key={hub}
                        type="button"
                        onClick={() => setMapHub(hub)}
                        className={`px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                          mapHub === hub
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {hub}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative flex-1 min-h-[320px] bg-slate-50 p-4">
                  <svg
                    viewBox="0 0 600 320"
                    className="w-full h-full min-h-[280px] rounded border border-slate-200 bg-[#F8FAFC]"
                    role="img"
                    aria-label={`${mapHub} corridor cab tracking schematic`}
                  >
                    {/* Subtle Grid */}
                    <defs>
                      <pattern
                        id="corridor-grid"
                        width="40"
                        height="40"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 40 0 L 0 0 0 40"
                          fill="none"
                          stroke="#E2E8F0"
                          strokeWidth="0.7"
                        />
                      </pattern>
                    </defs>
                    <rect width="600" height="320" fill="url(#corridor-grid)" />

                    {/* Arterial Roads */}
                    {mapHub === 'Gurugram' ? (
                      <>
                        <path
                          d="M 110 70 L 290 125 L 444 210"
                          fill="none"
                          stroke="#CBD5E1"
                          strokeWidth="6"
                          strokeLinecap="round"
                        />
                        <path
                          d="M 110 70 L 312 128 L 276 250"
                          fill="none"
                          stroke="#CBD5E1"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeDasharray="6 6"
                        />
                        <text x="110" y="52" fontSize="11" fontWeight="600" fill="#334155" textAnchor="middle">
                          DLF Cyber City
                        </text>
                        <text x="312" y="108" fontSize="10" fill="#64748B" textAnchor="middle">
                          DLF Phase 4
                        </text>
                        <text x="444" y="242" fontSize="10" fill="#64748B" textAnchor="middle">
                          Sector 56
                        </text>
                        <text x="276" y="278" fontSize="10" fill="#64748B" textAnchor="middle">
                          Sohna Road
                        </text>
                        <circle cx="110" cy="70" r="6" fill="#0F172A" />
                      </>
                    ) : (
                      <>
                        <path
                          d="M 110 70 L 324 160 L 492 134"
                          fill="none"
                          stroke="#CBD5E1"
                          strokeWidth="6"
                          strokeLinecap="round"
                        />
                        <path
                          d="M 110 70 L 324 160 L 276 230"
                          fill="none"
                          stroke="#CBD5E1"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeDasharray="6 6"
                        />
                        <text x="118" y="52" fontSize="11" fontWeight="600" fill="#334155" textAnchor="middle">
                          Manyata / ORR
                        </text>
                        <text x="324" y="140" fontSize="10" fill="#64748B" textAnchor="middle">
                          Indiranagar
                        </text>
                        <text x="492" y="114" fontSize="10" fill="#64748B" textAnchor="middle">
                          Whitefield
                        </text>
                        <text x="276" y="258" fontSize="10" fill="#64748B" textAnchor="middle">
                          Koramangala
                        </text>
                        <circle cx="110" cy="70" r="6" fill="#0F172A" />
                      </>
                    )}

                    {/* Cab Markers */}
                    {mapHubRiders.map((rider) => {
                      const cx = (rider.mapX / 100) * 600;
                      const cy = (rider.mapY / 100) * 320;
                      const isEsc = rider.status === 'Escalation Active';
                      const isWait = rider.status === 'Awaiting Confirmation';
                      const isSafe = rider.status === 'Safe Arrival Confirmed';
                      const fill = isEsc
                        ? '#DC2626'
                        : isWait
                          ? '#D97706'
                          : isSafe
                            ? '#15803D'
                            : '#0F172A';
                      const isSelected = selectedRider.id === rider.id;

                      return (
                        <g
                          key={rider.id}
                          onClick={() => setSelectedRiderId(rider.id)}
                          className="cursor-pointer"
                        >
                          {(isEsc || isWait || isSelected) && (
                            <circle
                              cx={cx}
                              cy={cy}
                              r={isEsc ? 22 : 16}
                              fill={isEsc ? 'rgba(220,38,38,0.16)' : isWait ? 'rgba(217,119,6,0.18)' : 'rgba(15,23,42,0.10)'}
                              stroke={fill}
                              strokeWidth="1.5"
                            />
                          )}
                          <circle cx={cx} cy={cy} r="8" fill={fill} stroke="#FFFFFF" strokeWidth="2" />
                          <text
                            x={cx}
                            y={cy - 14}
                            textAnchor="middle"
                            fontSize="10"
                            fontWeight="600"
                            fill="#0F172A"
                          >
                            {rider.name.split(' ')[0]} · {rider.cabNumber.slice(-4)}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
                <div className="px-5 py-3 border-t border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <span>
                    Selected: <strong className="text-slate-900">{selectedRider.name}</strong> · {selectedRider.coords}
                  </span>
                  <span className="font-mono tabular-nums text-slate-500">
                    Nearest Patrol: {selectedRider.qrtUnit} ({selectedRider.qrtDistanceKm} km)
                  </span>
                </div>
              </div>

              {/* Right Active Fleet Watchlist */}
              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg flex flex-col">
                <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-slate-500" />
                    <h2 className="text-sm font-bold text-slate-900">
                      Active Night Fleet
                    </h2>
                  </div>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {riders.length} vehicles
                  </span>
                </div>
                <div className="divide-y divide-slate-200 flex-1 overflow-y-auto">
                  {riders.map((rider) => {
                    const isSelected = selectedRider.id === rider.id;
                    return (
                      <button
                        key={rider.id}
                        type="button"
                        onClick={() => {
                          setSelectedRiderId(rider.id);
                          setMapHub(rider.hub);
                        }}
                        className={`w-full px-5 py-3.5 text-left transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                          isSelected ? 'bg-slate-100/80' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">
                            {rider.name}
                          </p>
                          <p className="text-xs text-slate-500 truncate mt-0.5 tabular-nums">
                            {rider.hub} · {rider.cabNumber} · Escort {rider.escortName.split(' ')[0]}
                          </p>
                        </div>
                        <div className="inline-flex items-center gap-1.5 shrink-0 text-xs font-semibold">
                          {renderStatusIcon(rider.status)}
                          <span className={statusTextColor(rider.status)}>
                            {rider.status === 'Safe Arrival Confirmed'
                              ? 'Safe'
                              : rider.status === 'Awaiting Confirmation'
                                ? `${countdown}s`
                                : rider.status === 'Escalation Active'
                                  ? 'Escalated'
                                  : rider.status}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Incident & Event Audit Log */}
            <section
              aria-label="Dispatch Audit Log"
              className="bg-white border border-slate-200 rounded-lg overflow-hidden"
            >
              <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <UserCheck className="h-4 w-4 text-slate-500" />
                  <h2 className="text-sm font-bold text-slate-900">
                    Live Safety Event Log
                  </h2>
                </div>
                <span className="text-xs text-slate-500 tabular-nums">
                  {auditLogs.length} events recorded
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-500">
                      <th className="py-2.5 px-5 whitespace-nowrap">Time</th>
                      <th className="py-2.5 px-5 whitespace-nowrap">Rider</th>
                      <th className="py-2.5 px-5 whitespace-nowrap">Source</th>
                      <th className="py-2.5 px-5">Event Detail</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs">
                    {auditLogs.map((log) => (
                      <tr
                        key={log.id}
                        className={log.severity === 'critical' ? 'bg-red-50/50' : ''}
                      >
                        <td className="py-3 px-5 font-mono text-slate-600 tabular-nums whitespace-nowrap">
                          {log.time}
                        </td>
                        <td className="py-3 px-5 font-semibold text-slate-900 whitespace-nowrap">
                          {log.riderName}
                          <span className="font-normal text-slate-500"> · {log.hub}</span>
                        </td>
                        <td className="py-3 px-5 text-slate-600 whitespace-nowrap">
                          {log.actor}
                        </td>
                        <td
                          className={`py-3 px-5 leading-relaxed ${
                            log.severity === 'critical'
                              ? 'text-red-800 font-medium'
                              : log.severity === 'success'
                                ? 'text-emerald-800 font-medium'
                                : log.severity === 'warning'
                                  ? 'text-amber-800 font-medium'
                                  : 'text-slate-700'
                          }`}
                        >
                          {log.event}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
