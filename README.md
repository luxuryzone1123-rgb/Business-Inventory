# My Business (میرا کاروبار) - Inventory & Profit/Loss Tracker

A simple, powerful inventory management app for small business owners (shopkeepers, traders, vendors) who buy products at one price and sell at a higher price. The app automatically calculates profit, loss, total sales, and gives AI-powered business advice.

## Features

### 📦 Product Management
- Add new products with name, buy price, sell price, quantity, and category
- Real-time margin calculator — instantly shows profit or loss per item with percentage
- Categories: General, Clothing, Food, Electronics, Home, Other
- Edit and delete products

### 📊 Inventory / Stock Tracking
- View all products currently in stock
- Filter by All / Profit Items / Loss Items
- Low stock warning when quantity drops below 5
- Each product card shows: buy price, sell price, current stock, profit/loss badge

### 💰 Sell Products
- Enter quantity sold and tap "Sell" on each product card
- App automatically deducts from stock
- Calculates total revenue and profit/loss for that transaction
- Records sale in history log with timestamp

### 🏠 Dashboard / Home Screen
- 4 summary cards: Total Profit, Total Loss, Total Sales Revenue, Stock Item Count
- Today's sales history list with item name, quantity, time, and profit/loss per transaction
- AI Insight box that updates based on business data

### 📈 Reports Page
- Total amount invested (buy price × total quantity)
- Total amount earned from sales
- Net profit or loss
- Number of items sold
- Bar chart showing profit per product
- AI business analysis summary

### 🤖 AI Advisor (Built-in)
- Automatically analyzes your product data
- Gives suggestions like: "Your best margin product is X, increase its stock"
- Warns when selling at a loss: "Sell price is too low, increase it"
- Motivational insight when profit is positive
- Break-even alert when neither profit nor loss

## Screens

| Screen | Icon | Purpose |
|--------|------|---------|
| Home | 🏠 | Dashboard with summary + history |
| Add | ➕ | Add new product form |
| Stock | 📦 | View and sell from inventory |
| Report | 📊 | Full business analytics |

## Language Support

The app supports bilingual interface:
- **English** - Full English interface
- **Urdu (اردو)** - Complete Urdu translation with RTL support

Toggle between languages using the button in the header.

## Business Logic

```
Profit per item = Sell Price - Buy Price
Total Profit = Sum of (profit × quantity sold) for all profitable transactions
Total Loss = Sum of (loss × quantity sold) for all loss-making transactions
Net = Total Profit - Total Loss
Total Sales Revenue = Sum of (sell price × quantity sold)
Total Invested = Sum of (buy price × total quantity added)
Margin % = ((Sell - Buy) / Buy) × 100
```

## Installation & Usage

### Option 1: Direct Browser Use (Recommended for Testing)

1. Simply open `index.html` in any modern web browser
2. The app works completely offline
3. All data is stored in your browser's localStorage

### Option 2: Local Server

For better performance and PWA features:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server
```

Then open `http://localhost:8000` in your browser.

### Option 3: Deploy to Web Hosting

Upload all files to any web hosting service:
- Netlify
- Vercel
- GitHub Pages
- Any traditional web host

The app is static and requires no backend.

## User Flow Example

1. **Open app** → See dashboard with zeros
2. **Tap Add** → Enter "Rice", Buy Rs 200, Sell Rs 400, Qty 50
3. **App shows** → "Profit Rs 200 per item (100% margin)"
4. **Tap Add button** → Product saved, toast shows "Product added ✓"
5. **Go to Stock** → See Rice card with profit badge
6. **Enter 10 in sell field** → Tap Sell → Stock becomes 40
7. **Home shows** → Profit Rs 2000, Sales Rs 4000
8. **AI says** → "Rice has the best margin, increase its stock!"
9. **Go to Report** → See full breakdown and chart

## Data Storage

- All data stored locally in browser's localStorage
- No login required
- Works completely offline
- Data persists between sessions
- Products array and sales history array stored as JSON

## Design Features

- **Mobile-first** design, max width 430px, fully responsive
- **Clean flat UI**, no heavy gradients
- **Color scheme**: Green primary (#1a7f5a), Red for loss, Amber for sales, Blue for stock
- **Card-based layout** with subtle borders
- **Smooth transitions** between pages
- **Toast notifications** for actions (added, sold, deleted)
- **Animated AI pulse** indicator

## File Structure

```
App Inventory/
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── storage.js          # localStorage utilities and data models
├── ai-advisor.js       # AI business intelligence logic
├── app.js              # Main application logic and UI handling
├── manifest.json       # PWA manifest for mobile installation
└── README.md          # This file
```

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Mobile Installation (PWA)

The app can be installed on mobile devices as a Progressive Web App:

1. Open the app in your mobile browser
2. Tap "Add to Home Screen" (menu option)
3. The app will be installed like a native app

## Converting to Android App

To publish on Google Play Store, wrap this PWA using:

### Option 1: Capacitor (Recommended)
```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init "My Business" com.merabusiness.app
npx cap add android
npx cap sync
npx cap open android
```

### Option 2: PWA Builder
Use [PWABuilder.com](https://www.pwabuilder.com) to automatically convert to APK.

## Privacy & Security

- All data stays on your device
- No data is sent to any server
- No tracking or analytics
- Completely private and secure

## Troubleshooting

**Data not saving?**
- Ensure localStorage is enabled in your browser
- Try clearing browser cache and restarting

**App not working offline?**
- Make sure you've loaded the app at least once while online
- Check that your browser supports PWA features

**Language not switching?**
- Refresh the page and try again
- Check browser console for errors

## Future Enhancements

Potential features for future versions:
- Export data to CSV/Excel
- Barcode/QR code scanning
- Multiple business profiles
- Cloud sync option
- Print receipts
- Supplier management
- Expense tracking

## License

This is a free, open-source project for small businesses.

## Support

For issues or questions, please check the code comments or modify as needed for your specific business requirements.

---

**Built with ❤️ for small business owners**
