import { beforeEach, describe, expect, it, vi } from 'vitest';

const axiosMocks = vi.hoisted(() => {
  const interceptors = {
    requestFulfilled: undefined as any,
    responseRejected: undefined as any,
  };
  const state = { createCount: 0 };
  const rawAuth: any = {
    get: vi.fn(),
    post: vi.fn(),
  };
  const instance: any = vi.fn();
  instance.get = vi.fn();
  instance.post = vi.fn();
  instance.interceptors = {
    request: {
      use: (onFulfilled: any) => {
        interceptors.requestFulfilled = onFulfilled;
      },
    },
    response: {
      use: (_onFulfilled: any, onRejected: any) => {
        interceptors.responseRejected = onRejected;
      },
    },
  };
  return { state, rawAuth, instance, interceptors };
});

vi.mock('axios', () => ({
  default: {
    create: vi.fn(() => {
      const client = axiosMocks.state.createCount % 2 === 0
        ? axiosMocks.rawAuth
        : axiosMocks.instance;
      axiosMocks.state.createCount += 1;
      return client;
    }),
  },
}));

import session, {
  clearBearerSession,
  clearXsrfToken,
  getBearerSession,
  hasBearerSession,
  setBearerSession,
} from '../../src/services/session';
import '../../src/services/config';

const HOME_URL = 'http://localhost:3000/';

const make401 = (overrides: Record<string, unknown> = {}) => ({
  config: {
    url: '/api/appointment/list',
    method: 'get',
    headers: {},
    ...overrides,
  },
  response: { status: 401, data: {} },
});

describe('401 refresh-retry transport', () => {
  beforeEach(() => {
    axiosMocks.rawAuth.get.mockReset();
    axiosMocks.rawAuth.post.mockReset();
    axiosMocks.instance.mockReset();
    clearXsrfToken();
    clearBearerSession();
    localStorage.clear();
    window.location.href = HOME_URL;
  });

  it('refreshes once and replays the failed request with the rotated token', async () => {
    setBearerSession('expired-token', 'Bearer');
    axiosMocks.rawAuth.get.mockResolvedValue({});
    axiosMocks.rawAuth.post.mockResolvedValue({
      headers: {},
      data: {
        accessToken: 'rotated-token',
        tokenType: 'Bearer',
      },
    });
    axiosMocks.instance.mockResolvedValue({ id: 'replayed' });

    const result = await axiosMocks.interceptors.responseRejected(make401());

    expect(axiosMocks.rawAuth.post).toHaveBeenCalledWith(
      '/api/auth/refresh',
      undefined,
      undefined,
    );
    expect(axiosMocks.instance).toHaveBeenCalledTimes(1);
    expect(axiosMocks.instance.mock.calls[0][0]._retry).toBe(true);
    expect(result).toEqual({ id: 'replayed' });
    expect(getBearerSession()).toEqual({ accessToken: 'rotated-token', tokenType: 'Bearer' });
    expect(localStorage.getItem('authToken')).toBeNull();
    expect(window.location.href).toBe(HOME_URL);
  });

  it.each([
    {
      label: 'HTTP 500',
      createError: (request: any) => ({
        config: request,
        response: { status: 500, data: {} },
      }),
      message: 'Internal Server Error. Please try again later.',
    },
    {
      label: 'network',
      createError: (request: any) => ({
        config: request,
        request: { readyState: 4 },
        message: 'network replay failed',
      }),
      message: 'No response from server. Please check your connection.',
    },
  ])(
    'propagates a same-epoch replay $label without outer 401 handling',
    async ({ createError, message }) => {
      setBearerSession('expired-token', 'Bearer');
      axiosMocks.rawAuth.get.mockResolvedValue({});
      axiosMocks.rawAuth.post.mockResolvedValue({
        headers: {},
        data: {
          accessToken: 'rotated-token',
          tokenType: 'Bearer',
        },
      });
      let replayError: any;
      axiosMocks.instance.mockImplementation(async (request: any) => {
        const prepared = axiosMocks.interceptors.requestFulfilled(request);
        expect(prepared.headers.Authorization).toBe('Bearer rotated-token');
        expect(prepared._retry).toBe(true);
        replayError = createError(prepared);
        return axiosMocks.interceptors.responseRejected(replayError);
      });
      const snackbars: unknown[] = [];
      const dispatchEvent = vi.spyOn(window, 'dispatchEvent').mockImplementation((event: Event) => {
        if (event.type === 'show-snackbar') {
          snackbars.push((event as CustomEvent).detail);
        }
        return true;
      });
      const terminateSession = vi.spyOn(session, 'terminateSession');

      try {
        const pending = axiosMocks.interceptors.responseRejected(make401());
        const pendingResult = pending.catch((error: unknown) => error);

        await vi.waitFor(() => expect(replayError).toBeDefined());
        const result = await pendingResult;
        expect(result).toBe(replayError);
        expect(axiosMocks.rawAuth.post).toHaveBeenCalledTimes(1);
        expect(axiosMocks.instance).toHaveBeenCalledTimes(1);
        expect(axiosMocks.instance.mock.calls[0][0]._retry).toBe(true);
        expect(getBearerSession()).toEqual({
          accessToken: 'rotated-token',
          tokenType: 'Bearer',
        });
        expect(terminateSession).not.toHaveBeenCalled();
        expect(window.location.href).toBe(HOME_URL);
        expect(snackbars).toEqual([{ message, severity: 'error' }]);
      } finally {
        terminateSession.mockRestore();
        dispatchEvent.mockRestore();
      }
    },
  );

  it('rejects the superseded mutation without replaying it under the newer bearer', async () => {
    setBearerSession('expired-token', 'Bearer');
    axiosMocks.rawAuth.get.mockResolvedValue({});
    let rejectRefresh: (reason?: unknown) => void = () => {};
    axiosMocks.rawAuth.post.mockImplementation(
      () =>
        new Promise((_resolve, reject) => {
          rejectRefresh = reject;
        }),
    );
    const originalError = make401({
      url: '/api/users/password',
      method: 'post',
      data: { currentPassword: 'a-password', newPassword: 'attacker-chosen' },
    });
    const dispatchEvent = vi.spyOn(window, 'dispatchEvent');
    const terminateSession = vi.spyOn(session, 'terminateSession');
    const clearLocalSession = vi.spyOn(session, 'clearLocalSession');

    try {
      const pending = axiosMocks.interceptors.responseRejected(originalError);
      await vi.waitFor(() => expect(axiosMocks.rawAuth.post).toHaveBeenCalledTimes(1));
      setBearerSession('newer-token', 'Bearer');
      rejectRefresh(new Error('stale refresh failure'));

      await expect(pending).rejects.toBe(originalError);
      expect(originalError.config._retry).toBe(true);
      expect(originalError.config._refreshSuperseded).toBe(true);
      expect(axiosMocks.instance).not.toHaveBeenCalled();
      expect(getBearerSession()).toEqual({ accessToken: 'newer-token', tokenType: 'Bearer' });
      expect(clearLocalSession).not.toHaveBeenCalled();
      expect(terminateSession).not.toHaveBeenCalled();
      expect(window.location.href).toBe(HOME_URL);
      expect(dispatchEvent).toHaveBeenCalledWith(expect.objectContaining({ type: 'show-snackbar' }));
      expect(dispatchEvent).not.toHaveBeenCalledWith(expect.objectContaining({ type: 'session-ended' }));
    } finally {
      clearLocalSession.mockRestore();
      terminateSession.mockRestore();
      dispatchEvent.mockRestore();
    }
  });


  it('does not repeat terminal effects when superseded refresh follows logout', async () => {
    setBearerSession('expired-token', 'Bearer');
    axiosMocks.rawAuth.get.mockResolvedValue({});
    let rejectRefresh: (reason?: unknown) => void = () => {};
    axiosMocks.rawAuth.post.mockImplementation(
      () =>
        new Promise((_resolve, reject) => {
          rejectRefresh = reject;
        }),
    );
    const terminateSession = vi.spyOn(session, 'terminateSession');

    try {
      const pending = axiosMocks.interceptors.responseRejected(make401());
      await vi.waitFor(() => expect(axiosMocks.rawAuth.post).toHaveBeenCalledTimes(1));
      session.terminateSession({ redirect: true });
      rejectRefresh(new Error('stale refresh failure'));

      await expect(pending).rejects.toBeDefined();
      expect(terminateSession).toHaveBeenCalledTimes(1);
      expect(axiosMocks.instance).not.toHaveBeenCalled();
      expect(hasBearerSession()).toBe(false);
    } finally {
      terminateSession.mockRestore();
    }
  });

  it('never replays cookie-session or credential routes', async () => {
    const ineligible = [
      { url: '/api/auth/refresh', method: 'post', redirects: false },
      { url: '/api/auth/logout', method: 'post', redirects: false },
      { url: '/api/auth/csrf', method: 'get', redirects: false },
      { url: '/api/auth/login', method: 'post', redirects: true },
      { url: '/oauth2/token', method: 'post', redirects: true },
    ];

    for (const route of ineligible) {
      setBearerSession('expired-token', 'Bearer');
      window.location.href = HOME_URL;

      await expect(
        axiosMocks.interceptors.responseRejected(make401(route)),
      ).rejects.toBeDefined();

      expect(axiosMocks.rawAuth.post).not.toHaveBeenCalled();
      expect(axiosMocks.instance).not.toHaveBeenCalled();
      expect(hasBearerSession()).toBe(false);
      // Cookie-session endpoints own their failure handling; credential
      // endpoints end the session and redirect.
      expect(window.location.href).toBe(route.redirects ? '/login' : HOME_URL);
    }
  });

  it('redirects to login when the refresh itself fails', async () => {
    setBearerSession('expired-token', 'Bearer');
    axiosMocks.rawAuth.get.mockResolvedValue({});
    axiosMocks.rawAuth.post.mockRejectedValue(new Error('refresh dead'));

    await expect(
      axiosMocks.interceptors.responseRejected(make401()),
    ).rejects.toBeDefined();

    expect(axiosMocks.instance).not.toHaveBeenCalled();
    expect(hasBearerSession()).toBe(false);
    expect(window.location.href).toBe('/login');
  });

  it('shares a single refresh across concurrent 401 retries', async () => {
    setBearerSession('expired-token', 'Bearer');
    let resolveRefresh: (value: unknown) => void = () => {};
    axiosMocks.rawAuth.get.mockResolvedValue({});
    axiosMocks.rawAuth.post.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveRefresh = resolve;
        }),
    );
    axiosMocks.instance.mockResolvedValue('replayed');

    const first = axiosMocks.interceptors.responseRejected(
      make401({ url: '/api/appointment/list' }),
    );
    const second = axiosMocks.interceptors.responseRejected(
      make401({ url: '/api/clinical-records/list' }),
    );
    await vi.waitFor(() => expect(axiosMocks.rawAuth.post).toHaveBeenCalledTimes(1));
    resolveRefresh({
      headers: {},
      data: { accessToken: 'rotated-token', tokenType: 'Bearer' },
    });
    const results = await Promise.all([first, second]);

    expect(axiosMocks.rawAuth.post).toHaveBeenCalledTimes(1);
    expect(axiosMocks.instance).toHaveBeenCalledTimes(2);
    expect(results).toEqual(['replayed', 'replayed']);
  });

  it('does not retry a request that already retried', async () => {
    setBearerSession('expired-token', 'Bearer');
    const error = make401();
    error.config._retry = true;

    await expect(
      axiosMocks.interceptors.responseRejected(error),
    ).rejects.toBeDefined();

    expect(axiosMocks.rawAuth.post).not.toHaveBeenCalled();
    expect(hasBearerSession()).toBe(false);
    expect(window.location.href).toBe('/login');
  });

  it('does not refresh or redirect on non-401 failures', async () => {
    setBearerSession('valid-token', 'Bearer');

    await expect(
      axiosMocks.interceptors.responseRejected({
        config: { url: '/api/appointment/list', method: 'get', headers: {} },
        response: { status: 500, data: {} },
      }),
    ).rejects.toBeDefined();

    expect(axiosMocks.rawAuth.post).not.toHaveBeenCalled();
    expect(getBearerSession()).toEqual({ accessToken: 'valid-token', tokenType: 'Bearer' });
    expect(window.location.href).toBe(HOME_URL);
  });

  it('clears state without redirecting when an anonymous call gets a 401', async () => {
    axiosMocks.rawAuth.get.mockRejectedValue(new Error('no cookie session'));
    axiosMocks.rawAuth.post.mockRejectedValue(new Error('no cookie session'));

    await expect(
      axiosMocks.interceptors.responseRejected(make401()),
    ).rejects.toBeDefined();

    // The refresh is attempted once (the call is retry-eligible) but no
    // redirect or broadcast follows its failure: there was no session.
    expect(axiosMocks.rawAuth.post).toHaveBeenCalledTimes(1);
    expect(hasBearerSession()).toBe(false);
    expect(window.location.href).toBe(HOME_URL);
  });
});

describe('error message surfacing', () => {
  it.each([
    { status: 400, shown: 'No bookable dates in range' },
    { status: 500, shown: 'Internal Server Error. Please try again later.' },
  ])('shows the backend reason only for 4xx (HTTP $status)', async ({ status, shown }) => {
    const snackbars: string[] = [];
    const dispatchEvent = vi.spyOn(window, 'dispatchEvent').mockImplementation((event: Event) => {
      if (event.type === 'show-snackbar') {
        snackbars.push((event as CustomEvent).detail.message);
      }
      return true;
    });
    const error = {
      message: `Request failed with status code ${status}`,
      config: { url: '/api/appointment/availability', method: 'post', headers: {} },
      response: { status, data: { success: false, message: 'No bookable dates in range' } },
    };

    try {
      const rejected = await axiosMocks.interceptors.responseRejected(error).catch((e: any) => e);
      expect(snackbars).toEqual([shown]);
      expect(rejected.message).toBe(status < 500 ? shown : `Request failed with status code ${status}`);
    } finally {
      dispatchEvent.mockRestore();
    }
  });
});
