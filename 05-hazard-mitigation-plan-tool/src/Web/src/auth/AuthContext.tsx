import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, setAuthHeadersProvider } from '../api/client';
import { isDevAuthEnabled, isEntraConfigured, loginRequest, msalInstance } from './msalConfig';
import { CurrentUser, UserRoleAssignment } from '../types';

interface AuthContextValue {
  user: CurrentUser | null;
  devPersonas: UserRoleAssignment[];
  isLoading: boolean;
  error: string | null;
  entraConfigured: boolean;
  devAuthEnabled: boolean;
  signInWithMicrosoft: () => Promise<void>;
  signInAsDevPersona: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const DEV_STORAGE_KEY = 'hre_dev_user_email';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [devPersonas, setDevPersonas] = useState<UserRoleAssignment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadSession = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      if (isDevAuthEnabled) {
        const personas = await api.getDevPersonas();
        setDevPersonas(personas);

        const savedEmail = sessionStorage.getItem(DEV_STORAGE_KEY);
        if (savedEmail) {
          setAuthHeadersProvider({
            getHeaders: async () => ({ 'X-Dev-User-Email': savedEmail })
          });
          const me = await api.getCurrentUser();
          setUser(me);
          setIsLoading(false);
          return;
        }
      }

      if (isEntraConfigured && msalInstance) {
        await msalInstance.initialize();
        const accounts = msalInstance.getAllAccounts();
        if (accounts.length > 0) {
          msalInstance.setActiveAccount(accounts[0]);
          setAuthHeadersProvider({
            getHeaders: async () => {
              const resp = await msalInstance!.acquireTokenSilent({
                ...loginRequest,
                account: accounts[0]
              });
              return { Authorization: `Bearer ${resp.accessToken}` };
            }
          });
          const me = await api.getCurrentUser();
          setUser(me);
        }
      }
    } catch (err) {
      sessionStorage.removeItem(DEV_STORAGE_KEY);
      setUser(null);
      setError(err instanceof Error ? err.message : 'Unable to restore session');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadSession();
  }, [loadSession]);

  const signInWithMicrosoft = useCallback(async () => {
    if (!isEntraConfigured || !msalInstance) {
      setError('Microsoft Entra ID client/tenant IDs are not configured in environment variables yet.');
      return;
    }
    setError(null);
    setIsLoading(true);
    try {
      await msalInstance.initialize();
      const loginResponse = await msalInstance.loginPopup(loginRequest);
      if (loginResponse.account) {
        msalInstance.setActiveAccount(loginResponse.account);
        setAuthHeadersProvider({
          getHeaders: async () => {
            const resp = await msalInstance!.acquireTokenSilent({
              ...loginRequest,
              account: loginResponse.account!
            });
            return { Authorization: `Bearer ${resp.accessToken}` };
          }
        });
        const signedIn = await api.recordSession();
        setUser(signedIn);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Microsoft sign-in failed');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signInAsDevPersona = useCallback(async (email: string) => {
    setError(null);
    setIsLoading(true);
    try {
      sessionStorage.setItem(DEV_STORAGE_KEY, email);
      setAuthHeadersProvider({
        getHeaders: async () => ({ 'X-Dev-User-Email': email })
      });
      const signedIn = await api.recordSession();
      setUser(signedIn);
    } catch (err) {
      sessionStorage.removeItem(DEV_STORAGE_KEY);
      setError(err instanceof Error ? err.message : 'Persona sign-in failed');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    sessionStorage.removeItem(DEV_STORAGE_KEY);
    setAuthHeadersProvider({ getHeaders: async () => ({}) });
    setUser(null);
    if (isEntraConfigured && msalInstance) {
      const account = msalInstance.getActiveAccount();
      if (account) {
        await msalInstance.logoutPopup({ account });
      }
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        devPersonas,
        isLoading,
        error,
        entraConfigured: isEntraConfigured,
        devAuthEnabled: isDevAuthEnabled,
        signInWithMicrosoft,
        signInAsDevPersona,
        signOut
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
