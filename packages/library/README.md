# @berry/icon-library

React SVG icon library with 18+ customizable icons.

## Installation

```bash
bun add @berry/icon-library
# or
npm install @berry/icon-library
```

## Usage

```tsx
import { AddIcon, SearchIcon, ProfileIcon } from "@berry/icon-library";

function App() {
  return (
    <div>
      {/* Basic usage */}
      <AddIcon />
      
      {/* With size */}
      <SearchIcon width={24} height={24} />
      
      {/* With color */}
      <ProfileIcon fill="blue" />
      
      {/* With className */}
      <MailIcon className="icon-class" />
      
      {/* With inline styles */}
      <LockFilledIcon style={{ color: 'red' }} />
    </div>
  );
}
```

## Available Icons

All icons accept standard SVG props (`width`, `height`, `fill`, `className`, `style`, etc.)

- AddIcon
- DeactivateIcon
- Dot
- ExpandArrowIcon
- ExpandCloseIcon
- GlobeFilledIcon
- LeftArrowIcon
- LocationPinFilledIcon
- LockFilledIcon
- MailIcon
- MobileFilledIcon
- MoreVerticalIcon
- ProfileIcon
- RightArrowIcon
- Search
- SMSIcon
- UserCircleFilledIcon
- ViewEditIcon

## Features

- ✅ TypeScript support
- ✅ Tree-shakeable
- ✅ Customizable via props
- ✅ No runtime dependencies (except React peer dependency)
- ✅ ESM format

## Peer Dependencies

- React ^18.3.1

## License

MIT
