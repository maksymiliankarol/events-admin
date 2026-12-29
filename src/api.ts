const { API_URL, ADMIN_KEY } = process.env

const request = async (method: string, path: string, body?: unknown) => {
  if (!API_URL || !ADMIN_KEY) throw new Error('Set API_URL and ADMIN_KEY in your env file')

  const res = await fetch(new URL(path, API_URL), {
    method,
    headers: {
      authorization: `Bearer ${ADMIN_KEY}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(120_000),
  })

  if (!res.ok) throw new Error(`${res.status}: ${await res.text()}`)
  return res.status === 204 ? null : res.json()
}

export const get = (path: string) => request('GET', path)
export const post = (path: string, body?: unknown) => request('POST', path, body)
export const del = (path: string) => request('DELETE', path)
