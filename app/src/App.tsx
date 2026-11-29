import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Boxes,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Menu,
  Megaphone,
  Monitor,
  Package,
  Plus,
  Settings,
  ShieldCheck,
  Users,
  Wallet,
  Wrench,
  X,
} from "lucide-react";

type Section =
  | "Dashboard"
  | "PCs"
  | "Customers"
  | "Inventory"
  | "Tasks"
  | "Finances"
  | "Marketing"
  | "Settings";

type PcRecord = {
  id: string;
  name: string;
  stage: "Planned";
  targetPrice: number | null;
  createdAt: string;
};

const navigation: { label: Section; icon: typeof LayoutDashboard }[] = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "PCs", icon: Monitor },
  { label: "Customers", icon: Users },
  { label: "Inventory", icon: Boxes },
  { label: "Tasks", icon: ClipboardList },
  { label: "Finances", icon: Wallet },
  { label: "Marketing", icon: Megaphone },
  { label: "Settings", icon: Settings },
];

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function App() {
  const [activeSection, setActiveSection] = useState<Section>("Dashboard");
  const [records, setRecords] = useState<PcRecord[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [pcName, setPcName] = useState("");
  const [targetPrice, setTargetPrice] = useState("");
  const [notice, setNotice] = useState("");

  const openNewPc = () => {
    setPcName("");
    setTargetPrice("");
    setIsFormOpen(true);
  };

  const createPc = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = pcName.trim();
    if (!cleanName) return;

    const parsedPrice = targetPrice.trim() ? Number(targetPrice) : null;
    const record: PcRecord = {
      id: `PC-${Date.now().toString(36).toUpperCase()}`,
      name: cleanName,
      stage: "Planned",
      targetPrice:
        parsedPrice !== null && Number.isFinite(parsedPrice) && parsedPrice >= 0
          ? parsedPrice
          : null,
      createdAt: new Date().toLocaleDateString(),
    };

    setRecords((current) => [record, ...current]);
    setIsFormOpen(false);
    setActiveSection("PCs");
    setNotice("Temporary preview record created. It is not saved to a database.");
  };

  const changeSection = (section: Section) => {
    setActiveSection(section);
    setMobileNavOpen(false);
    setNotice("");
  };

  const currentPage = navigation.find((item) => item.label === activeSection);
  const activeBuilds = records.length;

  return (
    <div className="app-shell">
      {mobileNavOpen && (
        <button
          className="mobile-scrim"
          aria-label="Close navigation"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      <aside className={`sidebar ${mobileNavOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Monitor size={21} strokeWidth={2.2} /></div>
          <div className="brand-copy">
            <strong>Jacob Skrove PCs</strong>
            <span>BUSINESS HUB</span>
          </div>
          <button className="icon-button sidebar-close" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map((item) => {
            const Icon = item.icon;
            const selected = activeSection === item.label;
            return (
              <button
                key={item.label}
                className={`nav-item ${selected ? "nav-item-active" : ""}`}
                onClick={() => changeSection(item.label)}
                aria-current={selected ? "page" : undefined}
              >
                <Icon size={18} strokeWidth={1.9} />
                <span>{item.label}</span>
                {item.label === "PCs" && records.length > 0 && (
                  <span className="nav-count">{records.length}</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-status">
            <span className="status-dot" />
            <div>
              <strong>Foundation preview</strong>
              <span>Local-only prototype</span>
            </div>
          </div>
          <div className="sidebar-owner">
            <div className="avatar">JS</div>
            <div className="owner-copy">
              <strong>Owner workspace</strong>
              <span>Single-user setup</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMobileNavOpen(true)}>
              <Menu size={20} />
            </button>
            <div className="breadcrumb">
              <span>Business Hub</span>
              <ChevronRight size={14} />
              <strong>{activeSection}</strong>
            </div>
          </div>
          <div className="topbar-right">
            <span className="preview-pill"><span /> Preview build</span>
            <div className="top-avatar">JS</div>
          </div>
        </header>

        <div className="page-content">
          <div className="preview-warning">
            <ShieldCheck size={17} />
            <p><strong>Preview only.</strong> Don't enter real customer or financial information yet. Records currently exist only in this browser session and are not backed up or synced.</p>
          </div>

          {notice && (
            <div className="inline-notice">
              <CheckCircle2 size={17} />
              <span>{notice}</span>
              <button aria-label="Dismiss notice" onClick={() => setNotice("")}><X size={15} /></button>
            </div>
          )}

          {activeSection === "Dashboard" && (
            <Dashboard
              records={records}
              onNewPc={openNewPc}
              onViewPcs={() => changeSection("PCs")}
            />
          )}

          {activeSection === "PCs" && (
            <PcPage records={records} onNewPc={openNewPc} />
          )}

          {activeSection === "Customers" && (
            <Placeholder
              icon={Users}
              title="Customers"
              description="Buyer profiles, purchase history, and lightweight inquiry tracking will live here."
              status="Planned for the first working release"
            />
          )}

          {activeSection === "Inventory" && (
            <Placeholder
              icon={Package}
              title="Inventory"
              description="Track individually identified components, opportunistic purchases, build allocations, and purchase costs."
              status="Planned after the PC record foundation"
            />
          )}

          {activeSection === "Tasks" && (
            <Placeholder
              icon={CalendarCheck}
              title="Task center"
              description="A single place for upcoming, overdue, recurring, and automatically generated business tasks."
              status="Planned for the first working release"
            />
          )}

          {activeSection === "Finances" && (
            <Placeholder
              icon={CircleDollarSign}
              title="Finances & capital"
              description="A centralized ledger for Cash and Checking, purchases, sales, expenses, transfers, and available capital."
              status="Planned for a later milestone"
            />
          )}

          {activeSection === "Marketing" && (
            <Placeholder
              icon={Megaphone}
              title="Marketing & listings"
              description="Manage separate listings for each platform, prepare Google Business Profile post templates, and track follow-up reminders."
              status="Planned for a later milestone"
            />
          )}

          {activeSection === "Settings" && (
            <Placeholder
              icon={Settings}
              title="Settings"
              description="Account security, backups, data exports, notifications, and CSC Workshop access will be configured here."
              status="Not configured yet"
            />
          )}
        </div>
      </main>

      {isFormOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setIsFormOpen(false);
        }}>
          <section className="modal" role="dialog" aria-modal="true" aria-labelledby="new-pc-title">
            <div className="modal-header">
              <div>
                <span className="eyebrow">PC RECORD</span>
                <h2 id="new-pc-title">Plan a PC</h2>
                <p>Start its record before sourcing parts.</p>
              </div>
              <button className="icon-button" aria-label="Close dialog" onClick={() => setIsFormOpen(false)}>
                <X size={19} />
              </button>
            </div>
            <form onSubmit={createPc} className="pc-form">
              <label>
                Build name <span>Required</span>
                <input
                  autoFocus
                  value={pcName}
                  onChange={(event) => setPcName(event.target.value)}
                  placeholder="e.g. November gaming PC"
                  required
                  maxLength={80}
                />
              </label>
              <label>
                Target selling price <span>Optional</span>
                <div className="input-with-prefix">
                  <span>$</span>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={targetPrice}
                    onChange={(event) => setTargetPrice(event.target.value)}
                    placeholder="550.00"
                  />
                </div>
              </label>
              <div className="form-footnote">New records start in the Planned stage. This preview record is temporary and will disappear when the page is refreshed.</div>
              <div className="modal-actions">
                <button type="button" className="button button-secondary" onClick={() => setIsFormOpen(false)}>Cancel</button>
                <button type="submit" className="button button-primary"><Plus size={16} /> Create preview record</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

function Dashboard({
  records,
  onNewPc,
  onViewPcs,
}: {
  records: PcRecord[];
  onNewPc: () => void;
  onViewPcs: () => void;
}) {
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">YOUR BUSINESS AT A GLANCE</span>
          <h1>Dashboard</h1>
          <p>A home base for the work behind every PC.</p>
        </div>
        <button className="button button-primary" onClick={onNewPc}><Plus size={17} /> Plan a PC</button>
      </div>

      <div className="stat-grid">
        <StatCard icon={Monitor} label="PC records" value={String(records.length)} detail="Created in this session" />
        <StatCard icon={Boxes} label="Inventory" value="—" detail="Database not connected" />
        <StatCard icon={ClipboardList} label="Open tasks" value="—" detail="Task center coming next" />
        <StatCard icon={Wallet} label="Available capital" value="—" detail="Financials not connected" />
      </div>

      <div className="dashboard-grid">
        <section className="panel primary-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">BUILD WORKFLOW</span>
              <h2>Your PCs</h2>
            </div>
            <button className="text-button" onClick={onViewPcs}>View all <ArrowUpRight size={15} /></button>
          </div>
          {records.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon"><Monitor size={24} /></div>
              <h3>Your first PC starts here</h3>
              <p>Create a record while the build is still an idea. Add sourcing, testing, listing, and sale details as you go.</p>
              <button className="button button-secondary" onClick={onNewPc}><Plus size={16} /> Plan your first PC</button>
            </div>
          ) : (
            <div className="pc-list">
              {records.slice(0, 4).map((record) => (
                <div className="pc-list-item" key={record.id}>
                  <div className="pc-thumb"><Monitor size={19} /></div>
                  <div className="pc-list-copy">
                    <strong>{record.name}</strong>
                    <span>{record.id} · Created {record.createdAt}</span>
                  </div>
                  <span className="stage-pill">Planned</span>
                  <span className="pc-list-price">{record.targetPrice === null ? "No target" : currency.format(record.targetPrice)}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="panel attention-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">NEXT UP</span>
              <h2>Tasks & reminders</h2>
            </div>
            <div className="panel-icon"><CalendarCheck size={18} /></div>
          </div>
          <div className="task-empty">
            <div className="task-empty-icon"><CheckCircle2 size={21} /></div>
            <div>
              <strong>No tasks yet</strong>
              <p>Automatic reminders will appear here as the task system is built.</p>
            </div>
          </div>
          <div className="mini-note">
            <Wrench size={16} />
            <span>First milestone: PC records, customers, issues, and tasks.</span>
          </div>
        </section>
      </div>

      <section className="getting-started">
        <div className="getting-icon"><FileText size={19} /></div>
        <div>
          <strong>Built around your actual workflow</strong>
          <p>Records will follow a PC from planning and sourcing through testing, listing, sale, and after-sale support.</p>
        </div>
        <span className="getting-tag">PHASE 1</span>
      </section>
    </>
  );
}

function PcPage({ records, onNewPc }: { records: PcRecord[]; onNewPc: () => void }) {
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">BUILD HISTORY</span>
          <h1>PC records</h1>
          <p>Every computer gets a permanent record, starting at the planning stage.</p>
        </div>
        <button className="button button-primary" onClick={onNewPc}><Plus size={17} /> Plan a PC</button>
      </div>
      <section className="panel records-panel">
        <div className="panel-heading records-toolbar">
          <div><h2>All PCs</h2><span className="muted-copy">{records.length} records in this preview session</span></div>
          <span className="filter-chip">All stages <ChevronRight size={14} /></span>
        </div>
        {records.length === 0 ? (
          <div className="empty-state compact-empty">
            <div className="empty-icon"><Monitor size={23} /></div>
            <h3>No PC records yet</h3>
            <p>Start with a planned build. You can add its parts and history as the project progresses.</p>
            <button className="button button-secondary" onClick={onNewPc}><Plus size={16} /> Create first PC record</button>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>PC / BUILD</th><th>STAGE</th><th>TARGET PRICE</th><th>CREATED</th></tr></thead>
              <tbody>
                {records.map((record) => (
                  <tr key={record.id}>
                    <td><strong>{record.name}</strong><span className="table-sub">{record.id}</span></td>
                    <td><span className="stage-pill">Planned</span></td>
                    <td>{record.targetPrice === null ? "—" : currency.format(record.targetPrice)}</td>
                    <td>{record.createdAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  detail,
}: {
  icon: typeof Monitor;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <section className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <div className="stat-icon"><Icon size={17} /></div>
      </div>
      <strong className={value === "—" ? "stat-value unavailable" : "stat-value"}>{value}</strong>
      <span className="stat-detail">{detail}</span>
    </section>
  );
}

function Placeholder({
  icon: Icon,
  title,
  description,
  status,
}: {
  icon: typeof Monitor;
  title: string;
  description: string;
  status: string;
}) {
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">BUSINESS WORKSPACE</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </div>
      <section className="panel module-placeholder">
        <div className="placeholder-icon"><Icon size={25} /></div>
        <span className="eyebrow">ON THE ROADMAP</span>
        <h2>This section is mapped out, not built yet.</h2>
        <p>{status}. We'll add it when the foundation is ready, without making you plan every detail in advance.</p>
        <div className="placeholder-status"><span className="status-dot" /> {status}</div>
      </section>
    </>
  );
}

export default App;