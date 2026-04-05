import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const StreamingContext = createContext(null);

const STORAGE_KEYS = {
  PURCHASED_MATCHES: 'ppv_purchased_matches',
  SEASON_PASS: 'ppv_season_pass',
  USER_BALANCE: 'ppv_user_balance',
  USER_DATA: 'ppv_user_data',
  PAYMENT_HISTORY: 'ppv_payment_history',
};

export function StreamingProvider({ children }) {
  const [purchasedMatches, setPurchasedMatches] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.PURCHASED_MATCHES);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [userData, setUserData] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.USER_DATA);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [hasSeasonPass, setHasSeasonPass] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.SEASON_PASS);
      return stored ? JSON.parse(stored) : false;
    } catch {
      return false;
    }
  });

  const [userBalance, setUserBalance] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.USER_BALANCE);
      return stored ? JSON.parse(stored) : 0;
    } catch {
      return 0;
    }
  });

  const [paymentHistory, setPaymentHistory] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.PAYMENT_HISTORY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [notification, setNotification] = useState(null);
  const [showWelcomePopup, setShowWelcomePopup] = useState(false);

  // Sync state with localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PURCHASED_MATCHES, JSON.stringify(purchasedMatches));
  }, [purchasedMatches]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SEASON_PASS, JSON.stringify(hasSeasonPass));
  }, [hasSeasonPass]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER_BALANCE, JSON.stringify(userBalance));
  }, [userBalance]);

  useEffect(() => {
    if (userData) {
      localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER_DATA);
    }
  }, [userData]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PAYMENT_HISTORY, JSON.stringify(paymentHistory));
  }, [paymentHistory]);

  const isAdmin = userData?.email === 'tanajifaiz' || userData?.name === 'tanajifaiz';

  const showNotification = useCallback((message, type = 'success') => {
    setNotification({ message, type, id: Date.now() });
    setTimeout(() => setNotification(null), 3500);
  }, []);

  const login = useCallback((email, password) => {
    const name = email.split('@')[0];
    const initials = name.substring(0, 2).toUpperCase();
    const isUserAdmin = email === 'tanajifaiz' || name === 'tanajifaiz';

    setUserData({ email, name, initials });

    if (isUserAdmin) {
      setHasSeasonPass(true);
      setUserBalance(999999); // Functional unlimited
      showNotification(`Welcome, Admin ${name}! System Access Granted.`, 'success');
    } else {
      setHasSeasonPass(false);
      setUserBalance(1000);
      setShowWelcomePopup(true);
      showNotification(`Welcome back, ${name}!`, 'success');
    }
    return true;
  }, [showNotification]);

  const logout = useCallback(() => {
    setUserData(null);
    setHasSeasonPass(false);
    setUserBalance(0);
    setPurchasedMatches([]);
    setPaymentHistory([]);
    setShowWelcomePopup(false);
    showNotification('Logged out successfully.', 'info');
  }, [showNotification]);

  const isMatchUnlocked = useCallback(
    (matchId) => hasSeasonPass || purchasedMatches.includes(matchId),
    [hasSeasonPass, purchasedMatches]
  );

  const addPaymentRecord = useCallback((amount, type, description) => {
    const record = {
      id: Date.now(),
      amount,
      type, // 'credit' | 'debit'
      description,
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    setPaymentHistory(prev => [record, ...prev]);
  }, []);

  const purchaseMatch = useCallback(
    (match) => {
      if (isAdmin) {
        showNotification(`Admin: ${match.team1.shortName} vs ${match.team2.shortName} already available.`, 'info');
        return true;
      }
      if (userBalance < match.price) {
        showNotification('Insufficient balance! Please add funds.', 'error');
        return false;
      }
      if (purchasedMatches.includes(match.id)) {
        showNotification('You already own this match!', 'info');
        return true;
      }
      setUserBalance((prev) => prev - match.price);
      setPurchasedMatches((prev) => [...prev, match.id]);
      addPaymentRecord(match.price, 'debit', `Unlocked ${match.team1.shortName} vs ${match.team2.shortName}`);
      showNotification(`✅ ${match.team1.shortName} vs ${match.team2.shortName} unlocked!`, 'success');
      return true;
    },
    [userBalance, purchasedMatches, showNotification, addPaymentRecord, isAdmin]
  );

  const purchaseSeasonPass = useCallback(
    (price) => {
      if (isAdmin) {
        showNotification('Admin: Season Pass already active.', 'info');
        return true;
      }
      showNotification('Season Pass Coming Soon!', 'info');
      return false;
    },
    [showNotification, isAdmin]
  );

  const addFunds = useCallback(
    (amount) => {
      if (isAdmin) {
        showNotification('Admin: Unlimited Credits active.', 'info');
        return;
      }
      showNotification('Recharge Coming Soon!', 'info');
    },
    [showNotification, isAdmin]
  );

  const resetAll = useCallback(() => {
    setPurchasedMatches([]);
    setHasSeasonPass(isAdmin);
    setUserBalance(isAdmin ? 999999 : 0);
    setPaymentHistory([]);
    showNotification('Account reset successfully.', 'info');
  }, [showNotification, isAdmin]);

  return (
    <StreamingContext.Provider
      value={{
        purchasedMatches,
        hasSeasonPass: hasSeasonPass || isAdmin,
        userBalance,
        userData,
        paymentHistory,
        notification,
        showWelcomePopup,
        setShowWelcomePopup,
        isMatchUnlocked,
        purchaseMatch,
        purchaseSeasonPass,
        addFunds,
        resetAll,
        login,
        logout,
        isAdmin,
      }}
    >
      {children}
    </StreamingContext.Provider>
  );
}

export function useStreaming() {
  const ctx = useContext(StreamingContext);
  if (!ctx) throw new Error('useStreaming must be used within StreamingProvider');
  return ctx;
}
