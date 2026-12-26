export function notFound(): never {
  throw new Response(null, { status: 404 });
}

export function redirect(location: string, status = 303): never {
  throw new Response(null, {
    status,
    headers: { Location: location },
  });
}

export function json(data: unknown, status = 200) {
  return Response.json(data, { status });
}

export function readCookie(request: Request, name: string) {
  const header = request.headers.get("cookie") ?? "";
  const parts = header.split(";");
  for (const part of parts) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return rest.join("=");
  }
  return undefined;
}
