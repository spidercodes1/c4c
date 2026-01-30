import React, { useState, useEffect, useRef } from "react";
import styles from "./Dashboard.module.css";

const NAV_ITEMS = [
  {
    id: "home",
    label: "Home",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9.5L12 3l9 6.5V20a2 2 0 01-2 2H5a2 2 0 01-2-2V9.5z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    id: "layers",
    label: "Change Status",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    id: "calendar",
    label: "Calendar",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
];

const EMPLOYEES = ["Carlos M.", "Ana S.", "Pedro L.", "Julia R.", "Rafael T."];

const INITIAL_ITEMS = [
  { id: 1, equipment: "Drill Press", employee: "Carlos M.", status: "pickup" },
  { id: 2, equipment: "Forklift", employee: "Ana S.", status: "pickup" },
  { id: 3, equipment: "Welding Kit", employee: "Pedro L.", status: "pickup" },
  { id: 4, equipment: "Generator", employee: "Julia R.", status: "return" },
  { id: 5, equipment: "Compressor", employee: "Carlos M.", status: "return" },
  { id: 6, equipment: "Scaffolding", employee: "Ana S.", status: "return" },
];

const MANAGER = "Mgr. Oliveira";

const UPCOMING_RETURNS = [
  { day: 18, label: "Compressor — due return", type: "upcoming" },
  { day: 22, label: "Welding Kit — due return", type: "upcoming" },
  { day: 27, label: "Scaffolding — due return", type: "upcoming" },
];

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 0).getDay();
}

/* ── Sign In Page ── */
function SignInPage({ onSignIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    onSignIn(email.trim());
  };

  return (
    <div className={styles.signInWrapper}>
      <div className={styles.signInCard}>
        <div className={styles.signInLogo}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 2 7 12 12 22 7 12 2" />
            <polyline points="2 17 12 22 22 17" />
            <polyline points="2 12 12 17 22 12" />
          </svg>
        </div>
        <h1 className={styles.signInTitle}>Welcome Back</h1>
        <p className={styles.signInSubtitle}>Sign in to your dashboard</p>

        <form className={styles.signInForm} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel} htmlFor="email">Email</label>
            <div className={styles.inputWrap}>
              <svg className={styles.inputIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <polyline points="22 4 12 13 2 4" />
              </svg>
              <input
                id="email"
                className={styles.signInInput}
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(""); }}
              />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.inputLabel} htmlFor="password">Password</label>
            <div className={styles.inputWrap}>
              <svg className={styles.inputIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0110 0v4" />
              </svg>
              <input
                id="password"
                className={styles.signInInput}
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(""); }}
              />
            </div>
          </div>

          {error && <p className={styles.signInError}>{error}</p>}

          <button className={styles.signInBtn} type="submit">Sign In</button>
        </form>

        <p className={styles.signInFooter}>
          Don't have an account? <span className={styles.signInLink}>Contact admin</span>
        </p>
      </div>
    </div>
  );
}

/* ── Alert Banner ── */
function AlertBanner({ message, onDismiss }) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 4000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div className={styles.alertBanner}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
      <span className={styles.alertText}>{message}</span>
      <button className={styles.alertClose} onClick={onDismiss}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}

/* ── Calendar ── */
function CalendarView({ returnLog }) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState(null);

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);
  const monthName = new Date(viewYear, viewMonth).toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  // Build events from real return log + upcoming static
  const allEvents = [
    ...returnLog
      .filter((r) => r.month === viewMonth && r.year === viewYear)
      .map((r) => ({ day: r.day, label: `${r.equipment} returned by ${r.employee}`, type: "returned" })),
    ...UPCOMING_RETURNS,
  ];

  const eventsForDay = (day) => allEvents.filter((e) => e.day === day);
  const eventDays = new Set(allEvents.map((e) => e.day));

  const goToPrevMonth = () => {
    setViewMonth((m) => (m === 0 ? (setViewYear((y) => y - 1), 11) : m - 1));
    setSelectedDay(null);
  };
  const goToNextMonth = () => {
    setViewMonth((m) => (m === 11 ? (setViewYear((y) => y + 1), 0) : m + 1));
    setSelectedDay(null);
  };

  const calendarCells = [];
  for (let i = 0; i < firstDay; i++) {
    calendarCells.push(<div key={`e-${i}`} className={styles.calDayEmpty} />);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const isSelected = selectedDay === d;
    const isToday = d === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear();
    const dayEvts = eventsForDay(d);
    calendarCells.push(
      <button
        key={d}
        className={`${styles.calDay} ${isSelected ? styles.calDaySelected : ""} ${isToday ? styles.calDayToday : ""}`}
        onClick={() => setSelectedDay(isSelected ? null : d)}
      >
        <span>{d}</span>
        {dayEvts.length > 0 && (
          <div className={styles.calDotRow}>
            {dayEvts.some((e) => e.type === "returned") && <span className={styles.calDotGreen} />}
            {dayEvts.some((e) => e.type === "upcoming") && <span className={styles.calDotRed} />}
          </div>
        )}
      </button>
    );
  }

  const selectedEvents = selectedDay ? eventsForDay(selectedDay) : [];

  return (
    <div className={styles.calendarWrapper}>
      <div className={styles.calendarCard}>
        <div className={styles.calHeader}>
          <button className={styles.calArrowBtn} onClick={goToPrevMonth}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
          </button>
          <span className={styles.calMonthTitle}>{monthName}</span>
          <button className={styles.calArrowBtn} onClick={goToNextMonth}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
          </button>
        </div>
        <div className={styles.calGrid}>
          {DAYS_OF_WEEK.map((d) => (
            <div key={d} className={styles.calWeekDay}>{d}</div>
          ))}
          {calendarCells}
        </div>
        <div className={styles.calLegend}>
          <span className={styles.calLegendItem}><span className={styles.calDotGreen} /> Returned</span>
          <span className={styles.calLegendItem}><span className={styles.calDotRed} /> Due Return</span>
        </div>
      </div>
      <div className={styles.calendarSidePanel}>
        <h3 className={styles.calSideTitle}>
          {selectedDay ? `Events — ${monthName.split(" ")[0]} ${selectedDay}` : "Select a day"}
        </h3>
        {selectedEvents.length > 0 ? (
          <div className={styles.calEventList}>
            {selectedEvents.map((evt, i) => (
              <div key={i} className={`${styles.calEventItem} ${evt.type === "returned" ? styles.calEventReturned : styles.calEventUpcoming}`}>
                <span className={styles.calEventDot} style={{ backgroundColor: evt.type === "returned" ? "#22c55e" : "#ef4444" }} />
                <div className={styles.calEventInfo}>
                  <span className={styles.calEventLabel}>{evt.label}</span>
                  <span className={styles.calEventDate}>{`${monthName.split(" ")[0]} ${evt.day}, ${viewYear}`}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className={styles.calNoEvents}>
            {selectedDay ? "No events on this day." : "Click a day to view return details."}
          </p>
        )}
      </div>
    </div>
  );
}

/* ── Dashboard status row ── */
function StatusRow({ color, equipment, employee }) {
  return (
    <div className={styles.statusRow}>
      <div className={styles.statusBar}>
        <div className={styles.statusBarContent}>
          <span className={styles.statusEquipment}>{equipment}</span>
          <span className={styles.statusEmployee}>{employee}</span>
        </div>
      </div>
      <span className={styles.statusDot} style={{ backgroundColor: color }} />
    </div>
  );
}

function MemberRow({ name, role }) {
  return (
    <div className={styles.memberRow}>
      <div className={styles.memberAvatar}>{name.charAt(0)}</div>
      <div className={styles.memberInfo}>
        <span className={styles.memberName}>{name}</span>
        <span className={styles.memberRole}>{role}</span>
      </div>
    </div>
  );
}

function TeamMember({ name }) {
  return (
    <div className={styles.teamMember}>
      <div className={styles.teamAvatar}>{name.charAt(0)}</div>
      <span className={styles.teamName}>{name}</span>
    </div>
  );
}

function Card({ title, children, className }) {
  return (
    <div className={`${styles.card} ${className || ""}`}>
      <span className={styles.cardLabel}>{title}</span>
      <div className={styles.cardContent}>{children}</div>
    </div>
  );
}

/* ── Change Status: employee dropdown ── */
function EmployeeDropdown({ employees, selected, onSelect }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={styles.dropdownWrap} ref={ref}>
      <button className={styles.dropdownToggle} onClick={() => setOpen(!open)}>
        <svg width="14" height="9" viewBox="0 0 14 9" fill="none">
          <path d="M1 1l6 6 6-6" stroke="#ccc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div className={styles.dropdownMenu}>
          {employees.map((emp) => (
            <button
              key={emp}
              className={`${styles.dropdownOption} ${emp === selected ? styles.dropdownOptionActive : ""}`}
              onClick={() => { onSelect(emp); setOpen(false); }}
            >
              <span className={styles.dropdownAvatar}>{emp.charAt(0)}</span>
              {emp}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function StatusItemRow({ item, employees, onAssign, onMarkReturned }) {
  return (
    <div className={styles.statusItem}>
      <div className={styles.statusItemIcon}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#bbb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M6 7V5a2 2 0 012-2h8a2 2 0 012 2v2" />
        </svg>
      </div>
      <span className={styles.statusItemText}>{item.equipment}</span>
      <span className={styles.statusItemAssigned}>{item.employee}</span>
      {item.status === "return" && (
        <button className={styles.returnBtn} onClick={() => onMarkReturned(item.id)}>
          Return
        </button>
      )}
      <EmployeeDropdown
        employees={employees}
        selected={item.employee}
        onSelect={(emp) => onAssign(item.id, emp)}
      />
    </div>
  );
}

function ChangeStatusView({ items, employees, onAssign, onMarkReturned, searchValue, onSearchChange, onClose }) {
  const filtered = items.filter(
    (it) =>
      it.equipment.toLowerCase().includes(searchValue.toLowerCase()) ||
      it.employee.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <div className={styles.changeStatusContent}>
      <div className={styles.changeStatusHeader}>
        <h2 className={styles.changeStatusTitle}>Change Status</h2>
        <div className={styles.searchBar}>
          <svg className={styles.searchIcon} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Search equipment or employee..."
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <button className={styles.searchClose} onClick={onClose}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round">
              <line x1="1" y1="1" x2="13" y2="13" />
              <line x1="13" y1="1" x2="1" y2="13" />
            </svg>
          </button>
        </div>
      </div>
      <div className={styles.statusList}>
        {filtered.map((item) => (
          <StatusItemRow
            key={item.id}
            item={item}
            employees={employees}
            onAssign={onAssign}
            onMarkReturned={onMarkReturned}
          />
        ))}
        {filtered.length === 0 && (
          <p className={styles.noResults}>No items match your search.</p>
        )}
      </div>
    </div>
  );
}

/* ── Main App ── */
export default function Dashboard() {
  const [signedIn, setSignedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [activeNav, setActiveNav] = useState("home");
  const [searchValue, setSearchValue] = useState("");
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [alerts, setAlerts] = useState([]);
  const [returnLog, setReturnLog] = useState([]);

  const handleSignIn = (email) => {
    setUserName(email.split("@")[0]);
    setSignedIn(true);
  };

  const handleAssign = (id, employee) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, employee } : it)));
  };

  const handleMarkReturned = (id) => {
    const item = items.find((it) => it.id === id);
    if (!item) return;
    const now = new Date();
    setReturnLog((prev) => [
      ...prev,
      {
        equipment: item.equipment,
        employee: item.employee,
        day: now.getDate(),
        month: now.getMonth(),
        year: now.getFullYear(),
      },
    ]);
    setItems((prev) => prev.filter((it) => it.id !== id));
    const alertId = Date.now();
    setAlerts((prev) => [...prev, { id: alertId, message: `${item.equipment} returned by ${item.employee}` }]);
  };

  const dismissAlert = (id) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  if (!signedIn) {
    return <SignInPage onSignIn={handleSignIn} />;
  }

  const pickups = items.filter((it) => it.status === "pickup");
  const returns = items.filter((it) => it.status === "return");

  return (
    <div className={styles.wrapper}>
      <div className={styles.alertStack}>
        {alerts.map((a) => (
          <AlertBanner key={a.id} message={a.message} onDismiss={() => dismissAlert(a.id)} />
        ))}
      </div>

      <div className={styles.container}>
        <header className={styles.header}>
          <svg className={styles.headerIcon} width="21" height="14" viewBox="0 0 21 14" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round">
            <line x1="1" y1="2" x2="20" y2="2" />
            <line x1="1" y1="7" x2="20" y2="7" />
            <line x1="1" y1="12" x2="20" y2="12" />
          </svg>
          <span className={styles.headerTitle}>Dashboard da @{userName}</span>
          <button className={styles.signOutBtn} onClick={() => setSignedIn(false)}>Sign Out</button>
        </header>

        <nav className={styles.sidebar}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`${styles.navItem} ${activeNav === item.id ? styles.navItemActive : ""}`}
              title={item.label}
              onClick={() => setActiveNav(item.id)}
            >
              {item.icon}
            </button>
          ))}
        </nav>

        {activeNav === "home" && (
          <main className={styles.main}>
            <div className={styles.managerBadge}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              {MANAGER}
            </div>
            <div className={styles.topRow}>
              <Card title="To Be Picked Up" className={styles.cardPickUp}>
                {pickups.map((it) => (
                  <StatusRow key={it.id} color="#22c55e" equipment={it.equipment} employee={it.employee} />
                ))}
                {pickups.length === 0 && <span className={styles.emptyCard}>No pending pickups</span>}
              </Card>
              <Card title="To Be Returned" className={styles.cardReturn}>
                {returns.map((it) => (
                  <StatusRow key={it.id} color="#ef4444" equipment={it.equipment} employee={it.employee} />
                ))}
                {returns.length === 0 && <span className={styles.emptyCard}>No pending returns</span>}
              </Card>
            </div>
            <div className={styles.bottomRow}>
              <Card title="Picked Up By" className={styles.cardSmall}>
                {pickups.map((it) => (
                  <MemberRow key={it.id} name={it.employee} role={it.equipment} />
                ))}
              </Card>
              <Card title="Returned By" className={styles.cardSmall}>
                {returns.map((it) => (
                  <MemberRow key={it.id} name={it.employee} role={it.equipment} />
                ))}
              </Card>
              <Card title="Team" className={styles.cardTeam}>
                {EMPLOYEES.map((emp) => (
                  <TeamMember key={emp} name={emp} />
                ))}
              </Card>
            </div>
          </main>
        )}

        {activeNav === "layers" && (
          <main className={styles.main}>
            <ChangeStatusView
              items={items}
              employees={EMPLOYEES}
              onAssign={handleAssign}
              onMarkReturned={handleMarkReturned}
              searchValue={searchValue}
              onSearchChange={setSearchValue}
              onClose={() => setActiveNav("home")}
            />
          </main>
        )}

        {activeNav === "calendar" && (
          <main className={styles.main}>
            <CalendarView returnLog={returnLog} />
          </main>
        )}
      </div>
    </div>
  );
}
