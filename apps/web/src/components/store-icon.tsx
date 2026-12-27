/** Line icons use the surrounding text colour. Interactive controls supply their own label. */
const paths = {
  'arrow-right': 'M3 12h17m-6.5-6.5L20 12l-6.5 6.5',
  'arrow-left': 'M21 12H4m6.5-6.5L4 12l6.5 6.5',
  'arrow-up-right': 'M5 19 19 5M6 5h13v13',
  'arrow-down': 'M12 3v17m6.5-6.5L12 20l-6.5-6.5',
  'chevron-down': 'm6 9 6 6 6-6',
  'chevron-left': 'm15 5-7 7 7 7',
  'chevron-right': 'm9 5 7 7-7 7',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2.2 5.3 5.5 5.5',
  close: 'M5 5l14 14M19 5 5 19',
  filter: 'M3 7h4m5 0h9M3 17h9m5 0h4M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  expand: 'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
  ruler: 'm2 15.5 13.5-13.5L22 8.5 8.5 22 2 15.5Zm11-11 2.5 2.5M10 7.5l1.5 1.5M7 10.5 9.5 13m-5.5.5L5.5 15',
  heart: 'M12 20.7 4 13C-1.7 7.2 6 0 11.2 5.3l.8.9.8-.9C18 0 25.7 7.2 20 13Z',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2',
  list: 'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
  check: 'm4 12 5 5 11-11',
  plus: 'M4 12h16m-8-8v16',
  minus: 'M4 12h16',
  menu: 'M2.5 5.5h19m-19 6.5h19m-19 6.5h19',
  gift: 'M2.5 8h19v4h-19zM4 12v9h16v-9m-8-4v13M12 8C10.5 1 5 1.5 5 5c0 2.1 2 3 7 3Zm0 0c1.5-7 7-6.5 7-3 0 2.1-2 3-7 3Z',
  truck: 'M3 17H1.5V5h13v12h-6m6-9h4l4 5v4H21m-6.5 0h1.3M8 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm13 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM15 13h7',
  book: 'M12 6c-3-2.5-7-2.5-10-2v15c4-1 7-.6 10 1.5 3-2.1 6-2.5 10-1.5V4c-3-.5-7-.5-10 2Zm0 0v14',
  returns: 'M8.5 4 3 9.5 8.5 15M3 9.5h12a6 6 0 0 1 0 12h-3',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4.7 2.45C12.5 12.25 12 12.7 12 14M12 17h.01',
  mail: 'M2 5h20v14H2zM2 6l10 8L22 6',
  user: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0',
  bracelets: 'M8 4.4a8.5 8.5 0 1 0 8 0M9.6 2h4.8v4H9.6zM6.7 16.7l.1.1m10.5-.1-.1.1M12 20v-2.5',
  necklaces: 'M2 3c2 6 3.5 10 10 13 6.5-3 8-7 10-13M12 16c-1 1-2.4 2.6-2.4 3.6a2.4 2.4 0 0 0 4.8 0C14.4 18.6 13 17 12 16ZM5 4q7 13 14 0',
  earrings: 'M4 5a2.5 2.5 0 1 1 3.5 2.3L7 9m7-4a2.5 2.5 0 1 1 3.5 2.3L17 9M7 9c-1 1.5-4 5.4-4 8a4 4 0 0 0 8 0c0-2.6-3-6.5-4-8Zm10 0c-1 1.5-4 5.4-4 8a4 4 0 0 0 8 0c0-2.6-3-6.5-4-8Z',
  'phone-charms': 'M9 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-6M7 18h4m6-8c-7-4-4-10-1-6 1 1.5 1 4 1 6Zm0 0c0-5 4-7 4-4 0 2-2 3-4 4Zm0 0 2 3m2 2a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm-2 2 1 4',
};

type StoreIconProps = {
  name: keyof typeof paths;
  size?: number;
  className?: string;
};

export function StoreIcon({ name, size = 20, className }: StoreIconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size}
      className={className} fill="none" stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
