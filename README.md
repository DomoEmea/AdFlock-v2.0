<div align="center">
  <img src="/images/logos/adflock_banner.png" alt="AdFlock Banner" width="600"/>
</div>

<div align="center">
  <img src="https://github.com/domoinc/domo-node-sdk/blob/master/domo.png?raw=true" width="400" height="400"/>
</div>

# Domo React Embed Filters

A modern Next.js application demonstrating Domo's embedded analytics capabilities with advanced filtering, user management, and a beautiful UI.

## Features

### Core Features
- 🔐 **Advanced Authentication**
  - JWT-based authentication
  - Session management
  - Secure password hashing
  - Role-based access control

- 📊 **Dashboard Management**
  - Multiple dashboard support
  - Dynamic dashboard loading
  - Programmatic filtering
  - Edit mode support

- 👥 **User Management**
  - User creation and editing
  - Role assignment
  - Dashboard access control
  - Filter customization per user

### UI/UX Features
- 🎨 **Modern Design**
  - Responsive layout
  - Dark mode support
  - Animated components
  - Neon effect buttons

- 🖼️ **Interactive Components**
  - Aurora background effects
  - Scroll animations
  - Loading states
  - Error handling

- 📱 **Responsive Design**
  - Mobile-friendly layout
  - Adaptive navigation
  - Flexible dashboard display

## Tech Stack

- ⚛️ **Frontend**
  - Next.js 14
  - TypeScript
  - Tailwind CSS
  - shadcn/ui
  - Framer Motion

- 🔧 **Backend**
  - Next.js API Routes
  - JWT Authentication
  - bcrypt Password Hashing
  - JSON File Database

- 🔌 **Integration**
  - Domo Embed SDK
  - REST APIs
  - Real-time Updates

## Setup Instructions

### Prerequisites

1. Node.js (v18+) - [Download](https://nodejs.org/en/download/)
2. npm or yarn
3. Domo Account with appropriate credentials

### Configuration

1. Clone and install dependencies:
   ```bash
   git clone [your-repo-url]
   cd domo-react-embed-filters
   npm install
   ```

2. Create a `.env` file with your credentials:
   ```env
   # Programmatic Filtering
   DOMO_CLIENT_ID=your_client_id
   DOMO_CLIENT_SECRET=your_client_secret

   # Edit Embed
   JWT_SECRET=your_jwt_secret
   KEY_ATTRIBUTE=your_key_attribute
   IDP_URL=your_idp_url
   ```

### Required Permissions

- **Client ID & Secret**: Requires scopes:
  - data
  - audit
  - user
  - dashboard

- **IDP URL**: Found in Domo under:
  Admin → Domo Everywhere → Embed → Routing

- **JWT Secret**: Generate under:
  Admin → Domo Everywhere → Embed → Routing → JWT Secret

- **Key Attribute**: Configure under:
  Admin → Domo Everywhere → Embed → Mapping

### Development

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

Default login:
```
Username: admin
Password: admin
```

### Whitelist Configuration

If using domain whitelisting, add your domain under:
- `https://{your_instance}.domo.com/admin/security/privateEmbedDomains`
- `https://{your_instance}.domo.com/admin/domo-everywhere/settings`

## Project Structure

```
src/
├── app/                 # Next.js app directory
│   ├── api/            # API routes
│   ├── components/     # Page components
│   └── (routes)/      # Page routes
├── components/
│   └── ui/            # Reusable UI components
└── lib/               # Utilities and configurations
```

## Notes

- This is a demonstration project and should be adapted for production use
- Keep your JWT secret secure
- Regularly update dependencies
- Monitor API rate limits
- Implement proper error logging in production

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
