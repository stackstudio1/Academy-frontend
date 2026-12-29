import React, { useState, useEffect } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { SEOHead } from '../../components/layout/SEOHead';
import {
  AnyEnquiry,
  WorkshopInterestRegistration,
  Programme,
  WorkshopFormat,
  ResourceArticle,
  SiteSettings,
  EnquiryStatus
} from '../../types';
import {
  Download,
  LogOut,
  Search
} from 'lucide-react';

export function AdminDashboardPage() {
  const { navigate } = useNavigation();

  // Authentication State
  const [currentUser, setCurrentUser] = useState<{ id: string; email: string; role: string } | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Tabs
  const [activeTab, setActiveTab] = useState<'enquiries' | 'workshops' | 'programmes' | 'articles' | 'settings'>('enquiries');

  // Enquiries State
  const [enquiries, setEnquiries] = useState<AnyEnquiry[]>([]);
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState('all');
  const [enquiryTypeFilter, setEnquiryTypeFilter] = useState('all');
  const [enquirySearch, setEnquirySearch] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState<AnyEnquiry | null>(null);
  const [noteInput, setNoteInput] = useState('');

  // Workshop Registrations State
  const [workshopRegistrations, setWorkshopRegistrations] = useState<WorkshopInterestRegistration[]>([]);

  // Content Management State
  const [programmes, setProgrammes] = useState<Programme[]>([]);
  const [workshopFormats, setWorkshopFormats] = useState<WorkshopFormat[]>([]);
  const [articles, setArticles] = useState<ResourceArticle[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);

  // Status update message
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Check auth
  useEffect(() => {
    fetch('/api/admin/me')
      .then((res) => {
        if (!res.ok) throw new Error('Not authenticated');
        return res.json();
      })
      .then((data) => {
        setCurrentUser(data.user);
        setAuthLoading(false);
      })
      .catch(() => {
        navigate('/admin/login');
      });
  }, [navigate]);

  // Load enquiries
  const loadEnquiries = () => {
    const params = new URLSearchParams();
    if (enquiryStatusFilter !== 'all') params.set('status', enquiryStatusFilter);
    if (enquiryTypeFilter !== 'all') params.set('type', enquiryTypeFilter);
    if (enquirySearch) params.set('search', enquirySearch);

    fetch(`/api/admin/enquiries?${params.toString()}`)
      .then((r) => r.json())
      .then((d) => setEnquiries(d.data || []))
      .catch(() => {});
  };

  useEffect(() => {
    if (currentUser) {
      loadEnquiries();
    }
  }, [currentUser, enquiryStatusFilter, enquiryTypeFilter, enquirySearch]);

  // Load workshop registrations
  const loadWorkshopRegistrations = () => {
    fetch('/api/admin/workshop-registrations')
      .then((r) => r.json())
      .then((d) => setWorkshopRegistrations(d.data || []))
      .catch(() => {});
  };

  // Load programmes, workshops, articles, settings
  const loadContentData = () => {
    fetch('/api/programmes')
      .then((r) => r.json())
      .then((d) => setProgrammes(d.data || []));

    fetch('/api/workshops')
      .then((r) => r.json())
      .then((d) => setWorkshopFormats(d.data || []));

    fetch('/api/resources')
      .then((r) => r.json())
      .then((d) => setArticles(d.data || []));

    fetch('/api/settings')
      .then((r) => r.json())
      .then((d) => setSiteSettings(d.data || null));
  };

  useEffect(() => {
    if (currentUser) {
      loadWorkshopRegistrations();
      loadContentData();
    }
  }, [currentUser]);

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    navigate('/admin/login');
  };

  const handleStatusChange = async (enquiryId: string, newStatus: EnquiryStatus) => {
    try {
      const res = await fetch(`/api/admin/enquiries/${enquiryId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (res.ok) {
        showToast(`Status updated to ${newStatus}`);
        loadEnquiries();
        if (selectedEnquiry?.id === enquiryId) {
          setSelectedEnquiry(data.data);
        }
      }
    } catch {
      showToast('Failed to update status');
    }
  };

  const handleAddNote = async (enquiryId: string) => {
    if (!noteInput.trim()) return;
    try {
      const res = await fetch(`/api/admin/enquiries/${enquiryId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: selectedEnquiry?.status || 'Contacted',
          internalNote: noteInput.trim()
        })
      });
      const data = await res.json();
      if (res.ok) {
        setNoteInput('');
        showToast('Internal note saved');
        loadEnquiries();
        setSelectedEnquiry(data.data);
      }
    } catch {
      showToast('Failed to save note');
    }
  };

  const handleToggleProgrammePublish = async (id: string, current: boolean) => {
    const res = await fetch(`/api/admin/programmes/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ published: !current })
    });
    if (res.ok) {
      showToast(`Programme ${!current ? 'published' : 'hidden'}`);
      loadContentData();
    }
  };

  const handleToggleWorkshopPublish = async (id: string, current: boolean) => {
    const res = await fetch(`/api/admin/workshops/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ published: !current })
    });
    if (res.ok) {
      showToast(`Workshop format ${!current ? 'published' : 'hidden'}`);
      loadContentData();
    }
  };

  const handleToggleArticlePublish = async (id: string, current: boolean) => {
    const res = await fetch(`/api/admin/resources/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ published: !current })
    });
    if (res.ok) {
      showToast(`Article ${!current ? 'published' : 'hidden'}`);
      loadContentData();
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!siteSettings) return;
    const res = await fetch('/api/admin/settings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(siteSettings)
    });
    if (res.ok) {
      showToast('Academy settings updated successfully');
    }
  };

  if (authLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center text-xs text-[var(--color-text)]">
        Verifying faculty authorization...
      </div>
    );
  }

  return (
    <>
      <SEOHead
        title="Faculty Management Portal | MindWash AI Academy"
        description="Internal admissions and enquiry management dashboard."
        canonicalPath="/admin"
      />

      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[var(--color-surface-contrast)] text-[var(--color-on-primary)] border border-[var(--color-border)] px-4 py-2.5 rounded-xl shadow-lg text-xs font-semibold animate-in slide-in-from-bottom-2 duration-200">
          {toastMessage}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--color-border)]">
          <div>
            <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider">
              Faculty Administration
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-[var(--color-heading)]">
              MindWash AI Academy Control Panel
            </h1>
            <div className="text-xs text-[var(--color-text)] mt-0.5">
              Logged in as <span className="font-semibold text-[var(--color-heading)]">{currentUser?.email}</span> ({currentUser?.role})
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`/api/admin/enquiries/export-csv?status=${enquiryStatusFilter}&type=${enquiryTypeFilter}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-heading)] bg-[var(--color-surface-elevated)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:bg-[var(--color-accent-tint)] rounded-lg transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[var(--color-brand-text)]" />
              <span>Export CSV</span>
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-heading)] bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-lg hover:border-[var(--color-primary)] hover:bg-[var(--color-accent-tint)] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 text-[var(--color-brand-text)]" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 border-b border-[var(--color-border)] pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('enquiries')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === 'enquiries'
                ? 'bg-[var(--color-primary)] text-[var(--color-on-primary)] shadow-xs'
                : 'bg-[var(--color-surface-elevated)] text-[var(--color-heading)] border border-[var(--color-border)] hover:bg-[var(--color-accent-tint)]'
            }`}
          >
            Enquiries ({enquiries.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('workshops')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === 'workshops'
                ? 'bg-[var(--color-primary)] text-[var(--color-on-primary)] shadow-xs'
                : 'bg-[var(--color-surface-elevated)] text-[var(--color-heading)] border border-[var(--color-border)] hover:bg-[var(--color-accent-tint)]'
            }`}
          >
            Workshop Registrations ({workshopRegistrations.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('programmes')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === 'programmes'
                ? 'bg-[var(--color-primary)] text-[var(--color-on-primary)] shadow-xs'
                : 'bg-[var(--color-surface-elevated)] text-[var(--color-heading)] border border-[var(--color-border)] hover:bg-[var(--color-accent-tint)]'
            }`}
          >
            Programmes ({programmes.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('articles')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === 'articles'
                ? 'bg-[var(--color-primary)] text-[var(--color-on-primary)] shadow-xs'
                : 'bg-[var(--color-surface-elevated)] text-[var(--color-heading)] border border-[var(--color-border)] hover:bg-[var(--color-accent-tint)]'
            }`}
          >
            Articles ({articles.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === 'settings'
                ? 'bg-[var(--color-primary)] text-[var(--color-on-primary)] shadow-xs'
                : 'bg-[var(--color-surface-elevated)] text-[var(--color-heading)] border border-[var(--color-border)] hover:bg-[var(--color-accent-tint)]'
            }`}
          >
            Academy Settings
          </button>
        </div>

        {/* TAB 1: ENQUIRIES MANAGEMENT */}
        {activeTab === 'enquiries' && (
          <div className="space-y-6">
            {/* Filter toolbar */}
            <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-4 border border-[var(--color-border)] shadow-xs flex flex-wrap items-center gap-3">
              <div className="flex-1 min-w-[200px] relative">
                <Search className="w-3.5 h-3.5 text-[var(--color-text)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={enquirySearch}
                  onChange={(e) => setEnquirySearch(e.target.value)}
                  placeholder="Search reference, name, or email..."
                  className="w-full pl-9 pr-3 py-1.5 text-xs text-[var(--color-heading)] placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)]"
                />
              </div>

              <select
                value={enquiryStatusFilter}
                onChange={(e) => setEnquiryStatusFilter(e.target.value)}
                className="px-3 py-1.5 text-xs bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg text-[var(--color-heading)] focus:border-[var(--color-primary)]"
              >
                <option value="all">All Statuses</option>
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Proposal Sent">Proposal Sent</option>
                <option value="Closed">Closed</option>
              </select>

              <select
                value={enquiryTypeFilter}
                onChange={(e) => setEnquiryTypeFilter(e.target.value)}
                className="px-3 py-1.5 text-xs bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg text-[var(--color-heading)] focus:border-[var(--color-primary)]"
              >
                <option value="all">All Types</option>
                <option value="corporate">Corporate Training</option>
                <option value="college">College Workshops</option>
                <option value="programme">Course Inquiries</option>
                <option value="general">General Messages</option>
              </select>
            </div>

            {/* Enquiries Master-Detail Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* List table */}
              <div className="lg:col-span-7 bg-[var(--color-surface-elevated)] rounded-2xl border border-[var(--color-border)] shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[var(--color-input-bg)] card-bullet font-mono uppercase text-[10px] border-b card-divider">
                      <tr>
                        <th className="py-3 px-4">Reference</th>
                        <th className="py-3 px-4">Type</th>
                        <th className="py-3 px-4">Lead / Org</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--color-border)]">
                      {enquiries.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="py-8 text-center text-xs card-description">
                            No enquiries found matching filters.
                          </td>
                        </tr>
                      ) : (
                        enquiries.map((enq) => {
                          const isSelected = selectedEnquiry?.id === enq.id;
                          return (
                            <tr
                              key={enq.id}
                              onClick={() => setSelectedEnquiry(enq)}
                              className={`cursor-pointer transition-colors ${
                                isSelected ? 'bg-[var(--color-accent-tint-strong)]' : 'hover:bg-[var(--color-row-hover)]'
                              }`}
                            >
                              <td className="py-3 px-4 font-mono font-bold card-bullet-marker">
                                {enq.referenceNumber}
                              </td>
                              <td className="py-3 px-4 uppercase text-[10px] font-mono card-bullet">
                                {enq.type}
                              </td>
                              <td className="py-3 px-4">
                                <div className="font-semibold card-title">{enq.fullName}</div>
                                <div className="text-[11px] card-bullet truncate max-w-[150px]">
                                  {enq.email}
                                </div>
                              </td>
                              <td className="py-3 px-4">
                                <span
                                  className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold border ${
                                    enq.status === 'New'
                                      ? 'bg-[var(--color-primary)] text-[var(--color-on-primary)] border-[var(--color-primary)]'
                                      : enq.status === 'Contacted'
                                      ? 'bg-[var(--color-accent-tint-strong)] card-title border card-divider'
                                      : enq.status === 'Proposal Sent'
                                      ? 'bg-[var(--color-input-bg)] card-bullet-marker border-[var(--color-primary)]'
                                      : 'bg-[var(--color-input-bg)] card-bullet border card-divider'
                                  }`}
                                >
                                  {enq.status}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-right">
                                <span className="card-cta font-bold">→</span>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Detail Panel */}
              <div className="lg:col-span-5 bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs">
                {selectedEnquiry ? (
                  <div className="space-y-5">
                    <div className="flex items-center justify-between pb-3 border-b card-divider">
                      <div>
                        <span className="text-[10px] font-mono uppercase card-bullet-marker font-bold">
                          {selectedEnquiry.type} Enquiry
                        </span>
                        <h3 className="text-base font-display font-bold card-title">
                          {selectedEnquiry.referenceNumber}
                        </h3>
                      </div>
                      <div className="text-right text-[11px] card-bullet font-mono">
                        {new Date(selectedEnquiry.createdAt).toLocaleDateString()}
                      </div>
                    </div>

                    {/* Status selection buttons */}
                    <div>
                      <div className="text-[11px] font-mono card-bullet uppercase mb-1.5">
                        Update Status:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {(['New', 'Contacted', 'Proposal Sent', 'Closed'] as EnquiryStatus[]).map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => handleStatusChange(selectedEnquiry.id, st)}
                            className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer transition-colors ${
                              selectedEnquiry.status === st
                                ? 'bg-[var(--color-primary)] text-[var(--color-on-primary)]'
                                : 'bg-[var(--color-input-bg)] card-title border border-[var(--color-border)] hover:bg-[var(--color-accent-tint)]'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Contact info */}
                    <div className="space-y-2 text-xs p-3.5 rounded-xl bg-[var(--color-input-bg)] border card-divider card-bullet">
                      <div>
                        <span className="font-semibold card-title">Name:</span> {selectedEnquiry.fullName}
                      </div>
                      <div>
                        <span className="font-semibold card-title">Email:</span>{' '}
                        <a href={`mailto:${selectedEnquiry.email}`} className="card-cta underline font-mono">
                          {selectedEnquiry.email}
                        </a>
                      </div>
                      {selectedEnquiry.phone && (
                        <div>
                          <span className="font-semibold card-title">Phone:</span> {selectedEnquiry.phone}
                        </div>
                      )}
                      <div>
                        <span className="font-semibold card-title">Marketing Consent:</span>{' '}
                        {selectedEnquiry.marketingConsent ? 'Yes' : 'No'}
                      </div>
                    </div>

                    {/* Payload Details */}
                    <div className="space-y-2 text-xs">
                      <div className="font-semibold card-title">Submission Details:</div>
                      <div className="bg-[var(--color-input-bg)] p-3 rounded-xl border card-divider space-y-1.5 font-mono text-[11px] card-title max-h-48 overflow-y-auto whitespace-pre-wrap">
                        {JSON.stringify(
                          Object.fromEntries(
                            Object.entries(selectedEnquiry).filter(
                              ([k]) => !['id', 'internalNotes', 'ipAddress'].includes(k)
                            )
                          ),
                          null,
                          2
                        )}
                      </div>
                    </div>

                    {/* Internal Notes */}
                    <div className="space-y-3 pt-3 border-t card-divider">
                      <div className="text-[11px] font-mono card-bullet uppercase">
                        Internal Academic Notes:
                      </div>
                      {selectedEnquiry.internalNotes && selectedEnquiry.internalNotes.length > 0 ? (
                        <div className="space-y-1.5 max-h-36 overflow-y-auto">
                          {selectedEnquiry.internalNotes.map((note, nIdx) => (
                            <div key={nIdx} className="text-xs p-2 rounded bg-[var(--color-input-bg)] border card-divider card-title">
                              {note}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-xs card-bullet italic">No internal notes added yet.</div>
                      )}

                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={noteInput}
                          onChange={(e) => setNoteInput(e.target.value)}
                          placeholder="Add internal note..."
                          className="flex-1 px-3 py-1.5 text-xs card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)]"
                        />
                        <button
                          type="button"
                          onClick={() => handleAddNote(selectedEnquiry.id)}
                          className="px-3 py-1.5 text-xs font-semibold bg-[var(--color-primary)] text-[var(--color-on-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] cursor-pointer"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-16 text-center text-xs card-description">
                    Select an enquiry from the table to view full submission details, update statuses, or add notes.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: WORKSHOP REGISTRATIONS */}
        {activeTab === 'workshops' && (
          <div className="bg-[var(--color-surface-elevated)] rounded-2xl border border-[var(--color-border)] shadow-xs overflow-hidden">
            <div className="p-4 bg-[var(--color-input-bg)] border-b card-divider flex items-center justify-between">
              <h3 className="text-sm font-display font-bold card-title">
                Registered Interest for On-Request Workshops
              </h3>
              <span className="text-xs card-bullet">Total: {workshopRegistrations.length}</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[var(--color-input-bg)] card-bullet font-mono uppercase text-[10px] border-b card-divider">
                  <tr>
                    <th className="py-3 px-4">Ref Number</th>
                    <th className="py-3 px-4">Workshop</th>
                    <th className="py-3 px-4">Attendee</th>
                    <th className="py-3 px-4">Org / College</th>
                    <th className="py-3 px-4">Mode / Timeline</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)]">
                  {workshopRegistrations.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-xs card-description">
                        No workshop registrations recorded yet.
                      </td>
                    </tr>
                  ) : (
                    workshopRegistrations.map((reg) => (
                      <tr key={reg.id} className="hover:bg-[var(--color-row-hover)]">
                        <td className="py-3 px-4 font-mono font-bold card-bullet-marker">
                          {reg.referenceNumber}
                        </td>
                        <td className="py-3 px-4 font-semibold card-title">
                          {reg.workshopTitle}
                        </td>
                        <td className="py-3 px-4 card-title">
                          <div>{reg.fullName}</div>
                          <div className="text-[11px] card-bullet font-mono">{reg.email}</div>
                        </td>
                        <td className="py-3 px-4 card-title">
                          <div>{reg.organisationOrCollege}</div>
                          <div className="text-[11px] card-bullet">{reg.roleOrStudyYear}</div>
                        </td>
                        <td className="py-3 px-4 card-title">
                          <div>{reg.preferredMode}</div>
                          <div className="text-[11px] card-bullet">{reg.preferredMonthYear}</div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-[var(--color-accent-tint-strong)] card-title border card-divider">
                            {reg.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: PROGRAMMES MANAGEMENT */}
        {activeTab === 'programmes' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-display font-bold card-title">
                Curriculum Programme Publication Status
              </h3>
            </div>

            <div className="bg-[var(--color-surface-elevated)] rounded-2xl border border-[var(--color-border)] shadow-xs overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[var(--color-input-bg)] card-bullet font-mono uppercase text-[10px] border-b card-divider">
                  <tr>
                    <th className="py-3 px-4">Programme Title</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Level</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Visibility Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)]">
                  {programmes.map((p) => (
                    <tr key={p.id} className="hover:bg-[var(--color-row-hover)]">
                      <td className="py-3 px-4 font-semibold card-title">
                        {p.title}
                      </td>
                      <td className="py-3 px-4 card-bullet">{p.category}</td>
                      <td className="py-3 px-4 card-bullet">{p.level}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold border ${
                            p.published
                              ? 'bg-[var(--color-accent-tint-strong)] card-title border card-divider'
                              : 'bg-[var(--color-input-bg)] card-bullet border card-divider'
                          }`}
                        >
                          {p.published ? 'Published' : 'Draft / Hidden'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => handleToggleProgrammePublish(p.id, p.published)}
                          className="px-2.5 py-1 rounded text-xs font-semibold card-title bg-[var(--color-input-bg)] border card-divider hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)] hover:text-[var(--color-on-primary)] cursor-pointer transition-colors"
                        >
                          {p.published ? 'Unpublish' : 'Publish'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: ARTICLES MANAGEMENT */}
        {activeTab === 'articles' && (
          <div className="space-y-4">
            <h3 className="text-sm font-display font-bold card-title">
              Resource Article Publications
            </h3>

            <div className="bg-[var(--color-surface-elevated)] rounded-2xl border border-[var(--color-border)] shadow-xs overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[var(--color-input-bg)] card-bullet font-mono uppercase text-[10px] border-b card-divider">
                  <tr>
                    <th className="py-3 px-4">Title</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Author</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)]">
                  {articles.map((art) => (
                    <tr key={art.id} className="hover:bg-[var(--color-row-hover)]">
                      <td className="py-3 px-4 font-semibold card-title">
                        {art.title}
                      </td>
                      <td className="py-3 px-4 card-bullet">{art.category}</td>
                      <td className="py-3 px-4 card-bullet">{art.author.name}</td>
                      <td className="py-3 px-4 card-bullet">{art.publishedDate}</td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => handleToggleArticlePublish(art.id, art.published)}
                          className="px-2.5 py-1 rounded text-xs font-semibold card-title bg-[var(--color-input-bg)] border card-divider hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)] hover:text-[var(--color-on-primary)] cursor-pointer transition-colors"
                        >
                          {art.published ? 'Unpublish' : 'Publish'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: SITE SETTINGS */}
        {activeTab === 'settings' && siteSettings && (
          <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-7 border border-[var(--color-border)] shadow-xs max-w-2xl">
            <h3 className="text-lg font-display font-bold card-title mb-1">
              Public Academy Metadata & Contact Configuration
            </h3>
            <p className="text-xs card-description mb-6">
              Update official contact routing and founder positioning displayed across footers and headers.
            </p>

            <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold card-title mb-1">General Contact Email</label>
                <input
                  type="email"
                  value={siteSettings.contactEmail}
                  onChange={(e) => setSiteSettings({ ...siteSettings, contactEmail: e.target.value })}
                  className="w-full px-3 py-2 card-title bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)]"
                />
              </div>

              <div>
                <label className="block font-semibold card-title mb-1">Admissions & Enquiries Email</label>
                <input
                  type="email"
                  value={siteSettings.enquiriesEmail}
                  onChange={(e) => setSiteSettings({ ...siteSettings, enquiriesEmail: e.target.value })}
                  className="w-full px-3 py-2 card-title bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)]"
                />
              </div>

              <div>
                <label className="block font-semibold card-title mb-1">Official Academy Tagline</label>
                <input
                  type="text"
                  value={siteSettings.tagline}
                  onChange={(e) => setSiteSettings({ ...siteSettings, tagline: e.target.value })}
                  className="w-full px-3 py-2 card-title bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer"
                >
                  Save Configuration
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
