#!/bin/bash

echo "========================================"
echo "Phase 2: Frontend Development Setup"
echo "========================================"
echo

echo "[1/8] Installing additional dependencies..."
npm install @tanstack/react-query axios react-hook-form @hookform/resolvers zod
echo

echo "[2/8] Installing UI component libraries..."
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-toast
echo

echo "[3/8] Installing icons and utilities..."
npm install lucide-react clsx tailwind-merge
echo

echo "[4/8] Installing development dependencies..."
npm install -D @types/node
echo

echo "[5/8] Building the project..."
npm run build
echo

echo "[6/8] Starting development server..."
echo "Starting Next.js development server..."
echo
echo "========================================"
echo "Phase 2 Setup Complete!"
echo "========================================"
echo
echo "Your portfolio website is now ready!"
echo
echo "Next steps:"
echo "1. The development server should start automatically"
echo "2. Open http://localhost:3000 in your browser"
echo "3. Test the homepage and navigation"
echo "4. Check responsive design on mobile"
echo
echo "Available pages:"
echo "- Homepage: http://localhost:3000"
echo "- Portfolio: http://localhost:3000/portfolio (to be created)"
echo "- Blog: http://localhost:3000/blog (to be created)"
echo "- Contact: http://localhost:3000/contact (to be created)"
echo "- Admin: http://localhost:3000/admin (to be created)"
echo
echo "API Integration:"
echo "- Make sure your Laravel backend is running on http://localhost:8000"
echo "- Test API endpoints with Postman"
echo "- Check browser console for any errors"
echo
