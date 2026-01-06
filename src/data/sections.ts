export type Service = {
  title: string
  description: string
  items: string[]
}

export type Project = {
  label: string
  title: string
  text: string
}

export type Step = {
  title: string
  text: string
}

export type Demo = {
  slug: string
  title: string
  description: string
  tech: string[]
}

export const services: Service[] = [
  {
    title: 'Aplikacje web/desktop/mobile',
    description:
      'Frontend w React+Vite+TS, Flutter (web/mobile) i Tauri (desktop). Spójny design, wydajność i gotowość na skalowanie.',
    items: ['SPA/MPA', 'React web', 'Flutter web/mobile', 'Tauri desktop'],
  },
  {
    title: 'Back-end i API',
    description:
      'API w JAVA Spring, Node.js/Express lub Python FastAPI, kolejki (RabbitMQ), logika biznesowa i integracje.',
    items: ['JAVA Spring', 'Python FastAPI', 'REST/Socket', 'PostgreSQL', 'RabbitMQ'],
  },
  {
    title: 'Doradztwo techniczne',
    description:
      'Analiza architektury, audyty kodu i automatyzacja procesów (CI/CD, monitoring). Z naciskiem na czysty kod i koszty.',
    items: ['CI/CD GitLab', 'Docker/Compose', 'Code review i roadmapy'],
  },
]

export const projects: Project[] = [
  {
    label: '01',
    title: 'Platforma B2B',
    text: 'Usprawnienie przepływu zamówień i raportów dzięki panelowi partnerskiemu z rolami i uprawnieniami.',
  },
  {
    label: '02',
    title: 'System raportowania',
    text: 'Modułowy dashboard do analityki operacyjnej z eksportami danych i automatycznymi alertami.',
  },
  {
    label: '03',
    title: 'Integracje zewnętrzne',
    text: 'Łączenie usług (płatności, CRM, magazyn) w jednolity ekosystem z monitoringiem błędów.',
  },
]

export const steps: Step[] = [
  {
    title: 'Rozpoznanie',
    text: 'Zbieram cele biznesowe, priorytety i ograniczenia, by zaproponować realny plan działania.',
  },
  {
    title: 'Projekt i implementacja',
    text: 'Przygotowuję architekturę, makiety oraz iteracyjne wdrożenia z regularnym feedbackiem.',
  },
  {
    title: 'Stabilizacja',
    text: 'Automatyczne testy, monitoring i dokumentacja, aby produkt był gotowy na dalszy rozwój.',
  },
]

export const demos: Demo[] = [
  {
    slug: 'my-music',
    title: 'My Music — chat dla zespołu',
    description:
      'AI chat muzyczny, który proponuje utwory i playlisty ze Spotify, z pastelowym różowo-czarnym motywem i widokiem pełnoekranowym.',
    tech: ['React', 'AI chat', 'Spotify API', 'UX pastel pink', 'Realtime'],
  },
  {
    slug: 'dashboard-iot',
    title: 'Dashboard IoT z alertami',
    description:
      'Real-time dane ze stacji, mapy i alerty push. Projekt zoptymalizowany pod słabsze urządzenia i duże wolumeny danych.',
    tech: ['WebSockets', 'Leaflet', 'Redis', 'Web Workers', 'Design system'],
  },
  {
    slug: 'portal-self-service',
    title: 'Portal self-service',
    description:
      'Obsługa zgłoszeń, statusów SLA i płatności. Wieloetapowe formularze, walidacja po stronie klienta i serwera.',
    tech: ['React Hook Form', 'FastAPI', 'Stripe', 'CI/CD', 'E2E Playwright'],
  },
]
