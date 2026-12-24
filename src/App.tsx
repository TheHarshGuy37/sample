import React, { useState, useEffect, useRef } from 'react';
import { ScreenTab, Vendor, VendorPackage, BudgetItem, CeremonialEvent, RoyalGuest } from './types';
import {
  INITIAL_VENDORS,
  AUSPICIOUS_MUHURATS,
  INITIAL_BUDGET_ITEMS,
  INITIAL_EVENTS,
  INITIAL_GUESTS,
} from './data/mockData';
import { Navbar } from './components/Navbar';
import { DirectoryView } from './components/DirectoryView';
import { VendorDetailModal } from './components/VendorDetailModal';
import { MuhuratCalendarView } from './components/MuhuratCalendarView';
import { BudgetTrackerView } from './components/BudgetTrackerView';
import { CeremonialItineraryView } from './components/CeremonialItineraryView';
import { GuestRosterView } from './components/GuestRosterView';
import { SaveTheDateModal } from './components/SaveTheDateModal';
import { BookingAdvanceModal } from './components/BookingAdvanceModal';
import { ShortlistDrawer } from './components/ShortlistDrawer';
import { AuthProvider, useAuth } from './firebase/authContext';
import {
  subscribeBudgetItems,
  saveBudgetItem,
  deleteBudgetItem,
  subscribeGuests,
  saveGuest,
  deleteGuest,
  subscribeEvents,
  saveEvent,
  getWeddingSettings,
  saveWeddingSettings,
} from './firebase/firestoreService';
import { Heart, ShieldCheck, Cloud, LogIn } from 'lucide-react';

const DEFAULT_WEDDING_DATE = '2027-02-14';
const DEFAULT_TOTAL_BUDGET = 1800000;
const SHORTLIST_STORAGE_KEY = 'utsava_shortlist_ids_v1';

function WeddingApp() {
  const { currentUser, loginWithGoogle } = useAuth();
  const [currentTab, setCurrentTab] = useState<ScreenTab>('directory');
  const [activeMuhuratDate, setActiveMuhuratDate] = useState<string>(DEFAULT_WEDDING_DATE);
  const [totalBudget, setTotalBudget] = useState<number>(DEFAULT_TOTAL_BUDGET);
  const [brideName, setBrideName] = useState<string>('Gayatri');
  const [groomName, setGroomName] = useState<string>('Devendra');
  const [venueName, setVenueName] = useState<string>('Sai Priya Beach Resort, Beach Road, Visakhapatnam');
  const [shortlistedIds, setShortlistedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(SHORTLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed.filter((id): id is string => typeof id === 'string');
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [vendors] = useState<Vendor[]>(INITIAL_VENDORS);
  const [muhuratDates] = useState(AUSPICIOUS_MUHURATS);
  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>(INITIAL_BUDGET_ITEMS);
  const [events, setEvents] = useState<CeremonialEvent[]>(INITIAL_EVENTS);
  const [guests, setGuests] = useState<RoyalGuest[]>(INITIAL_GUESTS);

  // Guard so deleting the last item never re-seeds defaults
  const seededRef = useRef<boolean>(false);

  // Modals & Drawers
  const [selectedVendorForModal, setSelectedVendorForModal] = useState<Vendor | null>(null);
  const [bookingModalState, setBookingModalState] = useState<{
    vendor: Vendor;
    selectedPackage?: VendorPackage;
  } | null>(null);
  const [isSaveTheDateOpen, setIsSaveTheDateOpen] = useState(false);
  const [isShortlistOpen, setIsShortlistOpen] = useState(false);

  // Persist guest-mode shortlist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(SHORTLIST_STORAGE_KEY, JSON.stringify(shortlistedIds));
    } catch {
      // Ignore storage errors
    }
  }, [shortlistedIds]);

  // Sync with Firestore when currentUser signs in
  useEffect(() => {
    if (!currentUser) return;

    let active = true;
    let unsubBudget: (() => void) | undefined;
    let unsubGuests: (() => void) | undefined;
    let unsubEvents: (() => void) | undefined;

    (async () => {
      const settings = await getWeddingSettings(currentUser.uid);
      if (!active) return;

      const alreadySeeded = Boolean(settings?.seeded);
      seededRef.current = alreadySeeded;

      if (settings) {
        if (settings.activeMuhuratDate) setActiveMuhuratDate(settings.activeMuhuratDate);
        if (typeof settings.totalBudget === 'number' && settings.totalBudget >= 500000) {
          setTotalBudget(settings.totalBudget);
        }
        if (settings.brideName) setBrideName(settings.brideName);
        if (settings.groomName) setGroomName(settings.groomName);
        if (settings.venueName) setVenueName(settings.venueName);
        if (Array.isArray(settings.shortlistedVendorIds)) {
          setShortlistedIds(settings.shortlistedVendorIds);
        }
      } else {
        // First-time user: seed settings once and mark seeded=true
        seededRef.current = true;
        await saveWeddingSettings(currentUser.uid, {
          activeMuhuratDate: DEFAULT_WEDDING_DATE,
          totalBudget: DEFAULT_TOTAL_BUDGET,
          shortlistedVendorIds: shortlistedIds,
          seeded: true,
        });
        await Promise.all([
          ...INITIAL_BUDGET_ITEMS.map((item) => saveBudgetItem(currentUser.uid, item)),
          ...INITIAL_GUESTS.map((g) => saveGuest(currentUser.uid, g)),
          ...INITIAL_EVENTS.map((ev) => saveEvent(currentUser.uid, ev)),
        ]);
      }

      if (!active) return;

      unsubBudget = subscribeBudgetItems(currentUser.uid, (items) => {
        if (items.length > 0 || seededRef.current) {
          setBudgetItems(items);
        }
      });

      unsubGuests = subscribeGuests(currentUser.uid, (loadedGuests) => {
        if (loadedGuests.length > 0 || seededRef.current) {
          setGuests(loadedGuests);
        }
      });

      unsubEvents = subscribeEvents(currentUser.uid, (loadedEvents) => {
        if (loadedEvents.length > 0) {
          setEvents(loadedEvents);
        } else if (!seededRef.current) {
          setEvents(INITIAL_EVENTS);
        }
      });
    })();

    return () => {
      active = false;
      if (unsubBudget) unsubBudget();
      if (unsubGuests) unsubGuests();
      if (unsubEvents) unsubEvents();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser]);

  // Wedding settings actions
  const handleSetActiveDate = (newDate: string) => {
    setActiveMuhuratDate(newDate);
    if (currentUser) {
      saveWeddingSettings(currentUser.uid, { activeMuhuratDate: newDate });
    }
  };

  const handleChangeTotalBudget = (newBudget: number) => {
    setTotalBudget(newBudget);
    if (currentUser) {
      saveWeddingSettings(currentUser.uid, {
        activeMuhuratDate,
        totalBudget: newBudget,
      });
    }
  };

  const handleSaveInvitationDetails = (details: {
    brideName: string;
    groomName: string;
    venueName: string;
  }) => {
    setBrideName(details.brideName);
    setGroomName(details.groomName);
    setVenueName(details.venueName);
    if (currentUser) {
      saveWeddingSettings(currentUser.uid, {
        activeMuhuratDate,
        brideName: details.brideName,
        groomName: details.groomName,
        venueName: details.venueName,
      });
    }
  };

  // Shortlist Actions
  const handleToggleShortlist = (vendorId: string) => {
    setShortlistedIds((prev) => {
      const next = prev.includes(vendorId)
        ? prev.filter((id) => id !== vendorId)
        : [...prev, vendorId];
      if (currentUser) {
        saveWeddingSettings(currentUser.uid, {
          activeMuhuratDate,
          shortlistedVendorIds: next,
        });
      }
      return next;
    });
  };

  const handleClearShortlist = () => {
    setShortlistedIds([]);
    if (currentUser) {
      saveWeddingSettings(currentUser.uid, {
        activeMuhuratDate,
        shortlistedVendorIds: [],
      });
    }
  };

  // Budget Actions
  const handleAddBudgetItem = (newItem: Omit<BudgetItem, 'id'>) => {
    const itemWithId: BudgetItem = {
      ...newItem,
      id: `b-${Date.now()}`,
    };
    setBudgetItems((prev) => [itemWithId, ...prev]);
    if (currentUser) {
      saveBudgetItem(currentUser.uid, itemWithId);
    }
  };

  const handleUpdateBudgetItem = (updated: BudgetItem) => {
    setBudgetItems((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
    if (currentUser) {
      saveBudgetItem(currentUser.uid, updated);
    }
  };

  const handleDeleteBudgetItem = (itemId: string) => {
    setBudgetItems((prev) => prev.filter((item) => item.id !== itemId));
    if (currentUser) {
      deleteBudgetItem(currentUser.uid, itemId);
    }
  };

  const handleRecordPayment = (itemId: string, additionalAmount: number) => {
    setBudgetItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          const newAdvance = Math.min(item.advancePaid + additionalAmount, item.allocatedAmount);
          const isCleared = newAdvance >= item.allocatedAmount;
          const updated: BudgetItem = {
            ...item,
            advancePaid: newAdvance,
            status: isCleared ? 'Fully Paid' : 'Advance Paid',
          };
          if (currentUser) {
            saveBudgetItem(currentUser.uid, updated);
          }
          return updated;
        }
        return item;
      })
    );
  };

  // Checklist Actions
  const handleToggleChecklist = (eventId: string, checklistId: string) => {
    setEvents((prev) =>
      prev.map((evt) => {
        if (evt.id === eventId) {
          const updatedEvent: CeremonialEvent = {
            ...evt,
            checklist: evt.checklist.map((item) =>
              item.id === checklistId ? { ...item, completed: !item.completed } : item
            ),
          };
          if (currentUser) {
            saveEvent(currentUser.uid, updatedEvent);
          }
          return updatedEvent;
        }
        return evt;
      })
    );
  };

  const handleAddChecklistItem = (eventId: string, task: string) => {
    setEvents((prev) =>
      prev.map((evt) => {
        if (evt.id === eventId) {
          const updatedEvent: CeremonialEvent = {
            ...evt,
            checklist: [...evt.checklist, { id: `c-${Date.now()}`, task, completed: false }],
          };
          if (currentUser) {
            saveEvent(currentUser.uid, updatedEvent);
          }
          return updatedEvent;
        }
        return evt;
      })
    );
  };

  const handleDeleteChecklistItem = (eventId: string, checklistId: string) => {
    setEvents((prev) =>
      prev.map((evt) => {
        if (evt.id === eventId) {
          const updatedEvent: CeremonialEvent = {
            ...evt,
            checklist: evt.checklist.filter((item) => item.id !== checklistId),
          };
          if (currentUser) {
            saveEvent(currentUser.uid, updatedEvent);
          }
          return updatedEvent;
        }
        return evt;
      })
    );
  };

  // Guest Actions
  const handleAddGuest = (newGuest: Omit<RoyalGuest, 'id'>) => {
    const guestWithId: RoyalGuest = {
      ...newGuest,
      id: `g-${Date.now()}`,
    };
    setGuests((prev) => [guestWithId, ...prev]);
    if (currentUser) {
      saveGuest(currentUser.uid, guestWithId);
    }
  };

  const handleUpdateGuest = (updated: RoyalGuest) => {
    setGuests((prev) => prev.map((g) => (g.id === updated.id ? updated : g)));
    if (currentUser) {
      saveGuest(currentUser.uid, updated);
    }
  };

  const handleDeleteGuest = (guestId: string) => {
    setGuests((prev) => prev.filter((g) => g.id !== guestId));
    if (currentUser) {
      deleteGuest(currentUser.uid, guestId);
    }
  };

  const handleToggleHamper = (guestId: string) => {
    setGuests((prev) =>
      prev.map((g) => {
        if (g.id === guestId) {
          const updated: RoyalGuest = { ...g, welcomeHamperDelivered: !g.welcomeHamperDelivered };
          if (currentUser) {
            saveGuest(currentUser.uid, updated);
          }
          return updated;
        }
        return g;
      })
    );
  };

  const handleUpdateGuestRsvp = (guestId: string, status: RoyalGuest['rsvpStatus']) => {
    setGuests((prev) =>
      prev.map((g) => {
        if (g.id === guestId) {
          const updated: RoyalGuest = { ...g, rsvpStatus: status };
          if (currentUser) {
            saveGuest(currentUser.uid, updated);
          }
          return updated;
        }
        return g;
      })
    );
  };

  const shortlistedVendors = vendors.filter((v) => shortlistedIds.includes(v.id));

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0F172A]">
      {/* Top Bar Navigation */}
      <Navbar
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        onOpenConcierge={() => setIsSaveTheDateOpen(true)}
        activeMuhuratDate={activeMuhuratDate}
      />

      {/* Cloud Sync Banner for Signed-Out Users */}
      {!currentUser && (
        <div className="bg-[#FFF1F2] border-b border-[#FFE4E6] px-4 py-2.5">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-[#5b4041]">
              <Cloud className="w-4 h-4 text-[#b90538] shrink-0" />
              <span>
                <strong>Plan your wedding online:</strong> Sign in with Google to save your budget, shortlist, guest list, and checklist across devices.
              </span>
            </div>
            <button
              onClick={loginWithGoogle}
              className="text-xs font-bold text-[#b90538] hover:text-[#92002a] underline shrink-0 flex items-center gap-1"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In with Google</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Screen Content */}
      <main className="flex-1">
        {currentTab === 'directory' && (
          <DirectoryView
            vendors={vendors}
            activeMuhuratDate={activeMuhuratDate}
            shortlistedIds={shortlistedIds}
            onToggleShortlist={handleToggleShortlist}
            onOpenShortlistDrawer={() => setIsShortlistOpen(true)}
            onChangeDate={handleSetActiveDate}
            onSelectVendor={(v: Vendor) => setSelectedVendorForModal(v)}
            onRequestBooking={(v: Vendor, pkg?: VendorPackage) =>
              setBookingModalState({ vendor: v, selectedPackage: pkg })
            }
            onNavigateToMuhurat={() => setCurrentTab('muhurat')}
          />
        )}

        {currentTab === 'muhurat' && (
          <MuhuratCalendarView
            muhuratDates={muhuratDates}
            activeMuhuratDate={activeMuhuratDate}
            onSetActiveDate={handleSetActiveDate}
            vendors={vendors}
            onSelectVendor={(v) => setSelectedVendorForModal(v)}
            onNavigateToDirectory={() => setCurrentTab('directory')}
          />
        )}

        {currentTab === 'budget' && (
          <BudgetTrackerView
            budgetItems={budgetItems}
            totalCapBudget={totalBudget}
            onChangeTotalBudget={handleChangeTotalBudget}
            onAddItem={handleAddBudgetItem}
            onUpdateItem={handleUpdateBudgetItem}
            onDeleteItem={handleDeleteBudgetItem}
            onRecordPayment={handleRecordPayment}
          />
        )}

        {currentTab === 'itinerary' && (
          <CeremonialItineraryView
            events={events}
            onToggleChecklistItem={handleToggleChecklist}
            onAddChecklistItem={handleAddChecklistItem}
            onDeleteChecklistItem={handleDeleteChecklistItem}
          />
        )}

        {currentTab === 'guests' && (
          <GuestRosterView
            guests={guests}
            onAddGuest={handleAddGuest}
            onUpdateGuest={handleUpdateGuest}
            onDeleteGuest={handleDeleteGuest}
            onToggleHamper={handleToggleHamper}
            onUpdateRsvp={handleUpdateGuestRsvp}
          />
        )}
      </main>

      {/* Modals & Drawers */}
      <VendorDetailModal
        vendor={selectedVendorForModal}
        activeMuhuratDate={activeMuhuratDate}
        isShortlisted={selectedVendorForModal ? shortlistedIds.includes(selectedVendorForModal.id) : false}
        onToggleShortlist={handleToggleShortlist}
        onClose={() => setSelectedVendorForModal(null)}
        onRequestBooking={(v, pkg) => {
          setSelectedVendorForModal(null);
          setBookingModalState({ vendor: v, selectedPackage: pkg });
        }}
      />

      <ShortlistDrawer
        isOpen={isShortlistOpen}
        onClose={() => setIsShortlistOpen(false)}
        shortlistedVendors={shortlistedVendors}
        totalBudget={totalBudget}
        onRemove={handleToggleShortlist}
        onClearAll={handleClearShortlist}
        onSelectVendor={(v) => setSelectedVendorForModal(v)}
        onRequestBooking={(v, pkg) => setBookingModalState({ vendor: v, selectedPackage: pkg })}
      />

      <BookingAdvanceModal
        vendor={bookingModalState?.vendor || null}
        selectedPackage={bookingModalState?.selectedPackage}
        activeMuhuratDate={activeMuhuratDate}
        isOpen={Boolean(bookingModalState)}
        onClose={() => setBookingModalState(null)}
        onConfirmBookingAdvance={(item) => {
          handleAddBudgetItem(item);
        }}
      />

      <SaveTheDateModal
        isOpen={isSaveTheDateOpen}
        onClose={() => setIsSaveTheDateOpen(false)}
        activeMuhuratDate={activeMuhuratDate}
        initialBrideName={brideName}
        initialGroomName={groomName}
        initialVenueName={venueName}
        onSaveDetails={handleSaveInvitationDetails}
      />

      {/* Footer */}
      <footer className="mt-16 bg-[#131b2e] text-white border-t border-[#283044] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-700/60">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#b90538] flex items-center justify-center text-white">
                <Heart className="w-4 h-4 fill-white text-white" />
              </div>
              <div>
                <span className="font-playfair text-xl font-bold tracking-tight block">UTSAVA</span>
                <span className="text-[10px] tracking-wider uppercase text-slate-400 block">
                  Indian Wedding Planning Made Simple
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs text-slate-300">
              <button onClick={() => setCurrentTab('directory')} className="hover:text-white transition-colors">
                Venues &amp; Services
              </button>
              <button onClick={() => setCurrentTab('muhurat')} className="hover:text-white transition-colors">
                Wedding Dates
              </button>
              <button onClick={() => setCurrentTab('budget')} className="hover:text-white transition-colors">
                Budget Planner
              </button>
              <button onClick={() => setCurrentTab('itinerary')} className="hover:text-white transition-colors">
                Event Schedule
              </button>
              <button onClick={() => setCurrentTab('guests')} className="hover:text-white transition-colors">
                Guest List
              </button>
            </div>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>© 2026–2027 Utsava. Connected to Firebase Cloud Firestore for real-time synchronization.</p>
            <div className="flex items-center gap-1.5 text-slate-400">
              <ShieldCheck className="w-4 h-4 text-[#10B981]" />
              <span>Firebase Auth &amp; Cloud Firestore Security Enabled</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <WeddingApp />
    </AuthProvider>
  );
}
