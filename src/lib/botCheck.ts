/**
 * Bot check: proves to the API that a real browser is asking.
 *
 * The API gives us a puzzle that takes a browser a fraction of a second. One
 * person hardly notices, but someone sending thousands of messages pays for it
 * thousands of times. It comes from ALTCHA (https://altcha.org). No cookies and
 * no outside service: only this page and our own API.
 *
 * The API side is game-phase-api `routes/altcha.js` and `middleware/botCheck.js`.
 * Common Era's site has the same helper, in src/app/services/botCheck.ts.
 */

/** Give up after this long, so a very slow device doesn't wait forever. */
const TIMEOUT_MS = 30_000;

/** More workers solve faster, but shouldn't take over the visitor's device. */
const MAX_WORKERS = 4;

/**
 * Get a puzzle from the API and solve it. Each solution works once.
 *
 * @param apiUrl - the API server's address, without a slash at the end
 * @param purpose - what it's for; listed in the API's config/botProtection.js
 * @returns the solution, to send as `altcha`. Or undefined if it couldn't be
 *   made: send the request anyway, the API decides whether it insists.
 */
export async function solveBotCheck(apiUrl: string, purpose: string): Promise<string | undefined> {
  // An AbortController cancels both the download and the solving.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    // import() loads code only when this line runs, so visitors who never send
    // a message don't download the solver. `?worker` is Vite's: it makes the
    // import a Web Worker, code that runs beside the page without freezing it.
    const [{ solveChallengeWorkers }, { default: PuzzleWorker }] = await Promise.all([
      import("altcha/lib"),
      import("altcha/workers/pbkdf2?worker"),
    ]);

    const response = await fetch(`${apiUrl}/altcha/challenge?${new URLSearchParams({ purpose })}`, {
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`The API answered ${response.status}`);
    const challenge = await response.json();

    const solution = await solveChallengeWorkers({
      challenge,
      concurrency: Math.min(MAX_WORKERS, navigator.hardwareConcurrency || 2),
      createWorker: () => new PuzzleWorker(),
      controller,
      timeout: TIMEOUT_MS,
    });
    if (!solution) throw new Error("No solution in time");

    // The API expects JSON as base64 text, the format ALTCHA's own box sends.
    return btoa(JSON.stringify({ challenge, solution }));
  } catch (err) {
    console.warn("Could not solve the bot check:", err);
    return undefined;
  } finally {
    clearTimeout(timer);
  }
}
