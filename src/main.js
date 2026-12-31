import './style.css';
import courses from './data/courses.json';
import employers from './data/employers.json';
import assemblyLogo from './assets/assembly-logo.svg';
import excelLogo from './assets/excel-logo.svg';
import mipsLogo from './assets/mips-logo.svg';
import uppsalaLogo from './assets/uppsala-universitet-logo.svg';
import gothenburgLogo from './assets/goteborgs-universitet-logo.svg';
import borasLogo from './assets/hogskolan-i-boras-logo.svg';
import gavleLogo from './assets/hogskolan-i-gavle-logo.svg';
import linkopingLogo from './assets/linkopings-universitet-logo.svg';
import { education, employerLogos, profile, visibility } from './config.js';

const universityLogos = new Map([
  ['uppsala universitet', uppsalaLogo],
  ['göteborgs universitet', gothenburgLogo],
  ['högskolan i borås', borasLogo],
  ['högskolan i gävle', gavleLogo],
  ['linköpings universitet', linkopingLogo],
]);

const employerAssetUrls = new Map(
  Object.entries(
    import.meta.glob('./assets/employers/*.{png,jpg,jpeg,webp,avif,svg}', {
      eager: true,
      import: 'default',
      query: '?url',
    }),
  ),
);

const localLanguageLogos = new Map([
  ['assembly', assemblyLogo],
  ['excel', excelLogo],
  ['mips', mipsLogo],
]);

const languageLogos = new Map([
  ['c', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg'],
  ['c++', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg'],
  ['css', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original-wordmark.svg'],
  ['erlang', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/erlang/erlang-original.svg'],
  ['express', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg'],
  ['figma', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg'],
  ['html', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original-wordmark.svg'],
  ['java', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg'],
  ['javascript', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg'],
  ['jira', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jira/jira-original.svg'],
  ['node', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original-wordmark.svg'],
  ['python', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg'],
  ['react', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg'],
  ['sql', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg'],
  ['typescript', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg'],
  ['vue', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg'],
  ['webpack', 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/webpack/webpack-original.svg'],
]);

const externalLinkIcon = createIcon(
  'M14 3h7v7m-1-6-9 9M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6',
);
const thesisIcon = createIcon(
  'M7 3h7l5 5v13H7z M14 3v5h5 M10 12h6 M10 16h6',
);
const contactIcons = {
  email: createIcon('M3 5h18v14H3z M3 6l9 7 9-7'),
  linkedIn: createIcon(
    'M5 8v11M5 5v.01M9 19v-6a4 4 0 0 1 8 0v6m-8-6v6',
    'M3 3h18v18H3z',
  ),
  gitHub: createIcon(
    'M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.4-3.7 1.4a13 13 0 0 0-6.7 0C6.8 1.1 5.6 1.5 5.6 1.5a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 4.1 8.7c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.7V22',
  ),
};

const element = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

function createIcon(pathData, secondaryPath = '') {
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('aria-hidden', 'true');
  icon.setAttribute('focusable', 'false');
  for (const data of [pathData, secondaryPath].filter(Boolean)) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', data);
    icon.append(path);
  }
  return icon;
}

function hasLink(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function normalizeAssetName(value) {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase('sv')
    .replace(/[^a-z0-9]/g, '');
}

function findEmployerLogo(employer) {
  const normalizedName = normalizeAssetName(employer.name);
  const assets = [...employerAssetUrls].map(([path, source]) => ({
    path,
    source,
    name: normalizeAssetName(path.split('/').pop().replace(/\.[^.]+$/, '')),
  }));
  const matchedAsset =
    assets.find((asset) => asset.name === normalizedName) ??
    assets.find((asset) => {
      const assetName = asset.name.replace(/logo$/, '');
      return assetName.length >= 4 && normalizedName.includes(assetName);
    });
  if (matchedAsset) return matchedAsset.source;

  if (hasLink(employer.logo)) {
    const path = employer.logo.trim().replaceAll('\\', '/').replace(/^\.\.\//, './');
    const logo = employerAssetUrls.get(path);
    if (logo) return logo;
    console.warn(
      `Logo asset "${employer.logo}" for "${employer.name}" was not found under src/assets/employers/.`,
    );
  }

  return employerLogos[employer.name.trim().toLocaleLowerCase('sv')];
}

function setDisclosureState(button, content, expanded, animate = false) {
  button.setAttribute('aria-expanded', String(expanded));
  if (animate) {
    content.setAttribute('aria-hidden', String(!expanded));
    content.inert = !expanded;
    content.classList.toggle('is-expanded', expanded);
  } else {
    content.hidden = !expanded;
  }
}

function setCourseDisclosureState(button, content, expanded, courseName) {
  setDisclosureState(button, content, expanded, true);
  button.title = expanded ? 'Dölj detaljer' : 'Visa detaljer';
  button.setAttribute(
    'aria-label',
    `${expanded ? 'Dölj' : 'Visa'} detaljer för ${courseName}`,
  );
  button.closest('.course-card').classList.toggle('is-collapsed', !expanded);
}

function createDisclosureButton(
  content,
  label,
  className,
  expanded,
  ariaLabel,
  { title = label || 'Visa detaljer', animate = false, onToggle } = {},
) {
  const button = element('button', className);
  button.type = 'button';
  button.setAttribute('aria-controls', content.id);
  if (ariaLabel) button.setAttribute('aria-label', ariaLabel);
  if (label) button.append(element('span', '', label));
  button.title = title;
  const icon = createIcon('m6 9 6 6 6-6');
  icon.classList.add('disclosure-icon');
  button.append(icon);
  setDisclosureState(button, content, expanded, animate);
  button.addEventListener('click', () => {
    if (onToggle) {
      onToggle(button);
      return;
    }
    const nextExpanded = button.getAttribute('aria-expanded') !== 'true';
    setDisclosureState(button, content, nextExpanded, animate);
  });
  return button;
}

function formatDate(date) {
  if (!date) return null;
  const value = String(date).trim();
  const match = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(value);
  if (!match) return value;

  const [, yearText, monthText, dayText] = match;
  if (!monthText) return yearText;

  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText ?? 1);
  const parsed = new Date(
    `${yearText}-${monthText}-${dayText ?? '01'}T00:00:00Z`,
  );
  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    return value;
  }

  return new Intl.DateTimeFormat('sv-SE', {
    year: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(parsed);
}

function dateRange(startDate, endDate) {
  const start = formatDate(startDate);
  const end = formatDate(endDate);
  if (!start && !end) return null;
  if (!start) return `Till ${end}`;
  if (!end) return `${start} – pågående`;
  return `${start} – ${end}`;
}

function addLogo(imageSrc, alt, className = 'brand-logo') {
  if (!imageSrc) return null;
  const image = element('img', className);
  image.src = imageSrc;
  image.alt = alt;
  image.loading = 'lazy';
  return image;
}

function addUniversityLogo(name) {
  return addLogo(
    universityLogos.get(name.trim().toLocaleLowerCase('sv')),
    '',
  );
}

function createExternalLink(label, url, icon = externalLinkIcon) {
  const link = element('a', 'icon-link');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  const emailAddress = url.startsWith('mailto:') ? url.slice('mailto:'.length) : null;
  if (emailAddress) {
    link.title = emailAddress;
    link.setAttribute('aria-label', emailAddress);
  } else {
    const destinationHint = ' (öppnas i en ny flik)';
    link.title = `${label}${destinationHint}`;
    link.setAttribute('aria-label', `${label}${destinationHint}`);
  }
  link.append(icon.cloneNode(true));
  return link;
}

function renderProfile() {
  const content = document.querySelector('#profile-content');
  const contactLinks = document.querySelector('#contact-links');
  document.querySelector('#profile-name').textContent = profile.name;

  if (visibility.profilePicture) {
    const picture = addLogo(profile.picture, `Porträtt av ${profile.name}`, 'profile-picture');
    picture.loading = 'eager';
    content.prepend(picture);
  }

  if (visibility.profileDescription) {
    content.insertBefore(
      element('p', 'profile-description', profile.description),
      contactLinks,
    );
  }

  const contacts = [
    ['email', 'E-post', hasLink(profile.email) ? `mailto:${profile.email}` : null],
    ['linkedIn', 'LinkedIn', profile.linkedIn],
    ['gitHub', 'GitHub', profile.gitHub],
  ];
  for (const [key, label, url] of contacts) {
    if (!visibility[key] || !hasLink(url)) continue;
    const link = createExternalLink(label, url, contactIcons[key]);
    link.classList.add('contact-link');
    link.append(element('span', '', label));
    contactLinks.append(link);
  }
}

function renderEmployerCard(employer, index) {
  const card = element('article', 'content-card employer-card');
  const heading = element('div', 'card-heading employer-card__top-row');
  const name = element('h3', '', employer.name);
  const logoSrc = findEmployerLogo(employer);
  const logo = addLogo(logoSrc, '');
  if (logo) {
    heading.append(logo);
  } else {
    const initials = element(
      'span',
      'brand-monogram',
      employer.name
        .split(/\s+/)
      .map((part) => part.match(/[\p{L}\p{N}]/u)?.[0] ?? '')
      .filter(Boolean)
      .slice(0, 2)
        .join('')
        .toLocaleUpperCase('sv'),
    );
    initials.setAttribute('aria-hidden', 'true');
    heading.append(initials);
  }

  const title = element('div', 'card-heading__title employer-card__title');
  title.append(name);
  const dateText = dateRange(employer.startDate, employer.endDate);
  if (dateText) {
    title.append(element('p', 'card-date employer-card__date', dateText));
  }
  heading.append(title);

  const actions = element('div', 'employer-card__actions');
  if (hasLink(employer.link)) {
    actions.append(createExternalLink(`Besök ${employer.name}`, employer.link));
  }

  const description = element('p', 'card-description', employer.description);
  const languages = Array.isArray(employer.languages)
    ? employer.languages.filter((language) => typeof language === 'string' && language.trim())
    : [];
  let languageList;
  if (languages.length) {
    languageList = element('div', 'language-list');
    languageList.id = `employer-languages-${index}`;
    languageList.setAttribute('role', 'group');
    languageList.setAttribute(
      'aria-label',
      `Programmeringsspråk för ${employer.name}`,
    );
    for (const language of languages) languageList.append(renderLanguage(language));
    const languageToggle = createDisclosureButton(
      languageList,
      '',
      'course-toggle employer-language-toggle',
      false,
      `Visa programmeringsspråk för ${employer.name}`,
      {
        title: 'Visa programmeringsspråk',
        onToggle: (button) => {
          const expanded = button.getAttribute('aria-expanded') !== 'true';
          setDisclosureState(button, languageList, expanded);
          button.title = `${expanded ? 'Dölj' : 'Visa'} programmeringsspråk`;
          button.setAttribute(
            'aria-label',
            `${expanded ? 'Dölj' : 'Visa'} programmeringsspråk för ${employer.name}`,
          );
        },
      },
    );
    actions.append(languageToggle);
  }

  if (actions.childElementCount) heading.append(actions);
  card.append(heading, description);
  if (languageList) card.append(languageList);

  return card;
}

function renderEmployment() {
  if (!visibility.employers) return;
  const section = element('section', 'page-section');
  section.setAttribute('aria-labelledby', 'employment-title');
  section.append(
    element('h2', 'section-title', 'Erfarenhet'),
  );
  const sectionTitle = section.querySelector('.section-title');
  sectionTitle.id = 'employment-title';
  sectionTitle.tabIndex = -1;
  const list = element('div', 'card-list employer-list');
  if (employers.length) {
    [...employers].reverse().forEach((employer, index) => {
      if (index > 0) {
        const connector = element('span', 'employment-connector');
        connector.setAttribute('aria-hidden', 'true');
        list.append(connector);
      }
      list.append(renderEmployerCard(employer, index));
    });
  } else {
    list.append(
      element(
        'p',
        'empty-state',
        'Arbetslivserfarenhet har inte lagts till ännu.',
      ),
    );
  }
  section.append(list);
  document.querySelector('#employment-root').append(section);
}

function renderLanguage(language) {
  const normalized = language.trim().toLocaleLowerCase('sv');
  const localSource = localLanguageLogos.get(normalized);
  const mappedSource = languageLogos.get(normalized);
  const source = localSource ?? mappedSource ?? getDeviconLogo(language);
  if (!source) {
    return createLanguageFallback(language);
  }
  const logo = addLogo(source, `${language}-logotyp`, 'language-logo');
  logo.title = language;
  if (!localSource && !mappedSource) {
    logo.addEventListener(
      'error',
      () => logo.replaceWith(createLanguageFallback(language)),
      { once: true },
    );
  }
  return logo;
}

function getDeviconLogo(language) {
  const slug = normalizeAssetName(language);
  if (!slug) return null;
  return `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`;
}

function createLanguageFallback(language) {
  const fallback = element('span', 'language-fallback', language);
  fallback.title = language;
  fallback.setAttribute('aria-label', language);
  return fallback;
}

function renderCourseCard(course) {
  const card = element('article', 'content-card course-card is-collapsed');
  const heading = element('div', 'course-card__heading');
  const title = element('h4', '', course.name);

  const institution = element('div', 'course-card__institution');
  const university = element('div', 'university-label');
  const universityLogo = addUniversityLogo(course.university);
  if (universityLogo) university.append(universityLogo);
  university.append(element('span', '', course.university));

  const details = element('div', 'course-details');
  details.id = `course-details-${course.id}`;
  details.setAttribute('aria-hidden', 'true');
  details.inert = true;
  const detailsContent = element('div', 'course-details__inner');
  const description =
    typeof course.description === 'string' && course.description
      ? `“${course.description}”`
      : course.description;
  detailsContent.append(element('p', 'card-description', description));
  const metadata = element('div', 'course-metadata');
  const credits = element('span', 'course-detail course-credits', `${course.credits} hp`);
  const dates = dateRange(course.startDate, course.endDate);
  if (dates) metadata.append(element('span', 'course-detail', dates));
  metadata.append(credits);
  detailsContent.append(metadata);

  const resources = element('div', 'course-resources');
  if (course.languages?.length) {
    const languageList = element('div', 'language-list');
    languageList.setAttribute('role', 'group');
    languageList.setAttribute('aria-label', 'Programmeringsspråk och verktyg');
    for (const language of course.languages) languageList.append(renderLanguage(language));
    resources.append(languageList);
  }
  if (hasLink(course.link)) {
    resources.append(createExternalLink(`Öppna kurssidan: ${course.name}`, course.link));
  }
  if (resources.childElementCount) detailsContent.append(resources);
  details.append(detailsContent);

  const expandButton = createDisclosureButton(
    details,
    '',
    'course-toggle',
    false,
    `Visa detaljer för ${course.name}`,
    {
      animate: true,
      title: 'Visa detaljer',
      onToggle: (button) => {
        const expanded = button.getAttribute('aria-expanded') !== 'true';
        setCourseDisclosureState(button, details, expanded, course.name);
      },
    },
  );
  institution.append(university, expandButton);
  heading.append(title, institution);

  card.append(heading, details);
  card.addEventListener('click', (event) => {
    if (expandButton.contains(event.target)) return;
    if (expandButton.getAttribute('aria-expanded') === 'true') return;
    setCourseDisclosureState(expandButton, details, true, course.name);
  });
  return card;
}

const courseCategories = [
  { key: 'computer science', title: 'Datavetenskap' },
  { key: 'math', title: 'Matematik' },
  { key: 'other', title: 'Övrigt' },
];

function getCourseLanguages() {
  const languages = new Map();
  for (const course of courses) {
    if (!Array.isArray(course.languages)) continue;
    for (const language of course.languages) {
      if (typeof language !== 'string' || !language.trim()) continue;
      const name = language.trim();
      const key = name.toLocaleLowerCase('sv');
      if (!languages.has(key)) languages.set(key, name);
    }
  }
  return [...languages.values()].sort((first, second) =>
    first.localeCompare(second, 'sv', { sensitivity: 'base' }),
  );
}

function renderEducation() {
  if (!visibility.education) return;
  const section = element('section', 'page-section');
  section.setAttribute('aria-labelledby', 'education-title');
  section.append(
    element('h2', 'section-title', 'Utbildning'),
  );
  const sectionTitle = section.querySelector('.section-title');
  sectionTitle.id = 'education-title';
  sectionTitle.tabIndex = -1;

  const overview = element('article', 'content-card education-overview');
  const heading = element('div', 'education-overview__heading');
  const title = element('h3', '', education.degree);
  const university = element('div', 'university-label education-overview__university');
  const logo = addUniversityLogo(education.university);
  if (logo) university.append(logo);
  university.append(element('span', '', education.university));

  const details = element('div', 'course-details');
  details.id = 'education-program-details';
  details.setAttribute('aria-hidden', 'true');
  details.inert = true;
  const detailsContent = element('div', 'course-details__inner');
  const resources = element('div', 'course-resources');
  const languages = getCourseLanguages();
  if (languages.length) {
    const languageList = element('div', 'language-list');
    languageList.setAttribute('role', 'group');
    languageList.setAttribute('aria-label', 'Programmeringsspråk och verktyg');
    for (const language of languages) languageList.append(renderLanguage(language));
    resources.append(languageList);
  }
  const links = element('div', 'education-overview__links');
  links.append(
    createExternalLink(
      `Öppna programsidan: ${education.degree}`,
      'https://www.uu.se/utbildning/program/kandidatprogram-datavetenskap',
    ),
  );
  const thesisLink = createExternalLink(
    'Examensarbete',
    'https://urn.kb.se/resolve?urn=urn:nbn:se:uu:diva-593539',
    thesisIcon,
  );
  thesisLink.title = 'Examensarbete';
  links.append(thesisLink);
  resources.append(links);
  const metadata = element('div', 'course-metadata');
  metadata.append(element('span', 'course-detail course-credits', '180 hp'));
  detailsContent.append(resources, metadata);
  details.append(detailsContent);

  const expandButton = createDisclosureButton(
    details,
    '',
    'course-toggle education-overview__toggle',
    false,
    `Visa detaljer för ${education.degree}`,
    {
      animate: true,
      title: 'Visa detaljer',
      onToggle: (button) => {
        const expanded = button.getAttribute('aria-expanded') !== 'true';
        setDisclosureState(button, details, expanded, true);
        button.title = expanded ? 'Dölj detaljer' : 'Visa detaljer';
        button.setAttribute(
          'aria-label',
          `${expanded ? 'Dölj' : 'Visa'} detaljer för ${education.degree}`,
        );
      },
    },
  );
  heading.append(title, expandButton);
  overview.append(
    heading,
    university,
    element('p', 'card-date', dateRange(education.startDate, education.endDate)),
    element('p', 'card-description', education.description),
    details,
  );
  section.append(overview);

  for (const category of courseCategories) {
    const categoryCourses = courses
      .filter((course) => course.discipline === category.key)
      .sort((first, second) =>
        first.name.localeCompare(second.name, 'sv', { sensitivity: 'base' }),
      );
    if (!categoryCourses.length) continue;
    const subsection = element('section', 'course-subsection');
    subsection.setAttribute('aria-labelledby', `category-${category.key.replaceAll(' ', '-')}`);
    const heading = element('h3', 'subsection-title');
    heading.id = `category-${category.key.replaceAll(' ', '-')}`;
    const list = element('div', 'card-list');
    list.id = `courses-${category.key.replaceAll(' ', '-')}`;
    for (const course of categoryCourses) list.append(renderCourseCard(course));
    const listInner = element('div', 'subsection-content__inner');
    listInner.append(list);
    const listContent = element('div', 'subsection-content');
    listContent.id = `${list.id}-content`;
    listContent.append(listInner);
    heading.append(
      createDisclosureButton(
        listContent,
        category.title,
        'subsection-toggle',
        true,
        `${category.title}, ${categoryCourses.length} ${
          categoryCourses.length === 1 ? 'kurs' : 'kurser'
        }`,
        { animate: true },
      ),
    );
    subsection.append(heading, listContent);
    section.append(subsection);
  }
  document.querySelector('#education-root').append(section);
}

function setupThemeToggle() {
  const root = document.documentElement;
  const toggle = document.querySelector('#theme-toggle');
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem('theme');
  } catch (error) {
    console.warn('Theme preference could not be read from local storage.', error);
  }
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme ?? (systemPrefersDark ? 'dark' : 'light');

  function setTheme(theme) {
    root.dataset.theme = theme;
    const isDark = theme === 'dark';
    toggle.setAttribute('aria-pressed', String(isDark));
    const action = isDark ? 'ljus' : 'mörkt';
    toggle.setAttribute('aria-label', `Aktivera ${action} läge`);
    toggle.title = `Aktivera ${action} läge`;
    toggle.querySelector('.theme-toggle__label').textContent =
      isDark ? 'Ljust läge' : 'Mörkt läge';
    toggle.querySelector('.theme-toggle__icon').textContent = isDark ? '☼' : '◐';
  }

  setTheme(initialTheme);
  toggle.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (error) {
      console.warn('Theme preference could not be saved to local storage.', error);
    }
  });
}

function setupBackToTop() {
  const button = document.querySelector('#back-to-top');
  const heading = document.querySelector('#profile-name');
  const updateVisibility = () => {
    button.hidden = window.scrollY < 420;
  };
  window.addEventListener('scroll', updateVisibility, { passive: true });
  button.addEventListener('click', () => {
    heading.focus({ preventScroll: true });
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';
    window.scrollTo({ top: 0, behavior });
  });
  updateVisibility();
}

function showDataError(error) {
  console.error('Unable to render portfolio data.', error);
  const alert = document.querySelector('#site-error');
  alert.textContent =
    'Sidans innehåll kunde inte visas. Ladda om sidan eller försök igen senare.';
  alert.hidden = false;
}

renderProfile();
setupThemeToggle();
setupBackToTop();
document.querySelector('#updated-year').textContent = String(new Date().getFullYear());
try {
  renderEmployment();
  renderEducation();
} catch (error) {
  showDataError(error);
}
